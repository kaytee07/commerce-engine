import { randomUUID } from "node:crypto";

import {
  HeadObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

import { apiError } from "@/lib/api/response";

const MAX_PRODUCT_IMAGE_BYTES = 5 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);

let s3Client: S3Client | null = null;

function getRequiredEnv(name: string) {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`${name} is required for product image uploads.`);
  }
  return value;
}

function getS3Client() {
  if (!s3Client) {
    s3Client = new S3Client({
      region: getRequiredEnv("AWS_REGION"),
      credentials: {
        accessKeyId: getRequiredEnv("AWS_ACCESS_KEY_ID"),
        secretAccessKey: getRequiredEnv("AWS_SECRET_ACCESS_KEY"),
      },
    });
  }

  return s3Client;
}

function getExtension(mimeType: string) {
  if (mimeType === "image/jpeg") return "jpg";
  if (mimeType === "image/png") return "png";
  if (mimeType === "image/webp") return "webp";
  if (mimeType === "image/gif") return "gif";
  return "bin";
}

function getPublicUrl(bucket: string, region: string, storageKey: string) {
  const publicBaseUrl = process.env.AWS_S3_PUBLIC_BASE_URL?.trim();

  if (publicBaseUrl) {
    return `${publicBaseUrl.replace(/\/$/, "")}/${storageKey}`;
  }

  return `https://${bucket}.s3.${region}.amazonaws.com/${storageKey}`;
}

export function validateProductImageMetadata(input: {
  contentType: string;
  sizeBytes: number;
}) {
  if (!ALLOWED_IMAGE_TYPES.has(input.contentType)) {
    return {
      ok: false as const,
      response: apiError("VALIDATION_ERROR", "Request validation failed.", {
        status: 400,
        details: {
          image: ["Upload a JPEG, PNG, WebP, or GIF image."],
        },
      }),
    };
  }

  if (input.sizeBytes > MAX_PRODUCT_IMAGE_BYTES) {
    return {
      ok: false as const,
      response: apiError("VALIDATION_ERROR", "Request validation failed.", {
        status: 400,
        details: {
          image: ["Product image must be 5 MB or smaller."],
        },
      }),
    };
  }

  return { ok: true as const };
}

export async function createPresignedProductImageUpload(input: {
  productId: string;
  contentType: string;
  sizeBytes: number;
}) {
  const validation = validateProductImageMetadata({
    contentType: input.contentType,
    sizeBytes: input.sizeBytes,
  });

  if (!validation.ok) {
    return validation;
  }

  const region = getRequiredEnv("AWS_REGION");
  const bucket = getRequiredEnv("AWS_S3_BUCKET");
  const storageKey = [
    "products",
    input.productId,
    `${randomUUID()}.${getExtension(input.contentType)}`,
  ].join("/");

  const command = new PutObjectCommand({
    Bucket: bucket,
    Key: storageKey,
    ContentType: input.contentType,
    CacheControl: "public, max-age=31536000, immutable",
  });

  const uploadUrl = await getSignedUrl(getS3Client(), command, {
    expiresIn: 60 * 5,
  });

  return {
    ok: true as const,
    upload: {
      uploadUrl,
      storageKey,
      publicUrl: getPublicUrl(bucket, region, storageKey),
      expiresInSeconds: 60 * 5,
    },
  };
}

export async function verifyProductImageUpload(input: {
  productId: string;
  storageKey: string;
  contentType: string;
  sizeBytes: number;
}) {
  const validation = validateProductImageMetadata({
    contentType: input.contentType,
    sizeBytes: input.sizeBytes,
  });

  if (!validation.ok) {
    return validation;
  }

  const expectedPrefix = `products/${input.productId}/`;

  if (!input.storageKey.startsWith(expectedPrefix)) {
    return {
      ok: false as const,
      response: apiError("VALIDATION_ERROR", "Request validation failed.", {
        status: 400,
        details: {
          storageKey: ["Upload key does not belong to this product."],
        },
      }),
    };
  }

  const region = getRequiredEnv("AWS_REGION");
  const bucket = getRequiredEnv("AWS_S3_BUCKET");

  const object = await getS3Client().send(
    new HeadObjectCommand({
      Bucket: bucket,
      Key: input.storageKey,
    }),
  );

  if (
    object.ContentType !== input.contentType ||
    object.ContentLength !== input.sizeBytes
  ) {
    return {
      ok: false as const,
      response: apiError("VALIDATION_ERROR", "Request validation failed.", {
        status: 400,
        details: {
          image: ["Uploaded image metadata does not match the signed upload."],
        },
      }),
    };
  }

  return {
    ok: true as const,
    image: {
      storageKey: input.storageKey,
      publicUrl: getPublicUrl(bucket, region, input.storageKey),
      mimeType: input.contentType,
      sizeBytes: input.sizeBytes,
    },
  };
}

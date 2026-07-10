import { randomBytes, argon2 as deriveArgon2 } from "node:crypto";
import { promisify } from "node:util";

const argon2 = promisify(deriveArgon2);

const HASH_ALGORITHM = "argon2id";
const HASH_MEMORY = 19_456;
const HASH_PASSES = 2;
const HASH_PARALLELISM = 1;
const HASH_TAG_LENGTH = 32;
const HASH_VERSION = 1;

function getPepper() {
  return process.env.AUTH_PASSWORD_PEPPER || undefined;
}

export async function hashPassword(password: string) {
  const salt = randomBytes(16);
  const derivedKey = await argon2(HASH_ALGORITHM, {
    message: password,
    nonce: salt,
    parallelism: HASH_PARALLELISM,
    tagLength: HASH_TAG_LENGTH,
    memory: HASH_MEMORY,
    passes: HASH_PASSES,
    secret: getPepper(),
  });

  return [
    HASH_ALGORITHM,
    `v=${HASH_VERSION}`,
    `m=${HASH_MEMORY},t=${HASH_PASSES},p=${HASH_PARALLELISM}`,
    salt.toString("base64url"),
    derivedKey.toString("base64url"),
  ].join("$");
}

export async function verifyPassword(password: string, storedHash: string) {
  const [algorithm, versionPart, paramsPart, saltPart, hashPart] =
    storedHash.split("$");

  if (
    algorithm !== HASH_ALGORITHM ||
    versionPart !== `v=${HASH_VERSION}` ||
    !paramsPart ||
    !saltPart ||
    !hashPart
  ) {
    return false;
  }

  const params = Object.fromEntries(
    paramsPart.split(",").map((item) => {
      const [key, value] = item.split("=");
      return [key, Number(value)];
    }),
  );

  const derivedKey = await argon2(HASH_ALGORITHM, {
    message: password,
    nonce: Buffer.from(saltPart, "base64url"),
    parallelism: params.p,
    tagLength: Buffer.from(hashPart, "base64url").byteLength,
    memory: params.m,
    passes: params.t,
    secret: getPepper(),
  });

  return derivedKey.toString("base64url") === hashPart;
}

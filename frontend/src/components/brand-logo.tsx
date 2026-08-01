import Image from "next/image";

export function BrandLogo({
  className = "",
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <span className={`brand-logo ${className}`.trim()}>
      <Image
        src="/brand/p10-caps-logo.png"
        alt="P10 Caps"
        width={500}
        height={500}
        priority={priority}
        sizes="(max-width: 720px) 132px, 170px"
      />
    </span>
  );
}

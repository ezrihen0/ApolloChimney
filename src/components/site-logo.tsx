import Link from "next/link";

type SiteLogoProps = {
  size?: "header" | "drawer" | "footer";
  onClick?: () => void;
};

export function SiteLogo({ size = "header", onClick }: SiteLogoProps) {
  return (
    <Link
      href="/"
      className={`site-logo site-logo-${size}`}
      aria-label="Apollo Chimney & Fireplace home"
      onClick={onClick}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/brand/apollo-logo.png"
        srcSet="/images/brand/apollo-logo-128.webp 128w, /images/brand/apollo-logo-256.webp 256w, /images/brand/apollo-logo-512.webp 512w"
        sizes={size === "footer" ? "96px" : "64px"}
        width={506}
        height={512}
        alt="Apollo Chimney & Fireplace"
      />
    </Link>
  );
}

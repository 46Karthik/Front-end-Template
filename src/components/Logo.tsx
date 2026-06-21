import React from "react";
import Image from "next/image";

interface LogoProps {
  /** Rendered width in px. */
  width?: number;
  /** Rendered height in px. If omitted, derived from the asset's aspect ratio. */
  height?: number;
  /** Show the "SVIC / Group Of Companies" wordmark next to/below the icon. */
  showText?: boolean;
  /** Layout: icon+text side by side, or icon above text. */
  orientation?: "vertical" | "horizontal";
  /** Optional alt text override. */
  alt?: string;
  /** className passthrough for layout. */
  className?: string;
  /** Use for above-the-fold logos (e.g. navbar) to skip Next/Image lazy loading. */
  priority?: boolean;
}

// Natural pixel size of each source asset — used to keep aspect ratio correct.
const FULL_LOGO = { src: "/LOGO.jpeg", width: 1025, height: 986 };
const ICON_ONLY = { src: "/svic-icon.png", width: 600, height: 595 };

/**
 * SVIC brand logo, rendered from the real artwork:
 * - `svic-icon.png`: icon glyph only (used when showText is false, or as the
 *   compact mark for a collapsed sidebar).
 * - `svic-logo.png`: full lockup (icon + "SVIC" + "Group Of Companies").
 *
 * Both files need to live in your project's `/public` folder.
 */
export default function Logo({
  width = 160,
  height,
  showText = true,
  orientation = "vertical",
  alt = "SVIC Group of Companies",
  className,
  priority = false,
}: LogoProps) {
  // Icon-only: collapsed sidebar / favicon-style usage, always square-ish.
  if (!showText) {
    const resolvedHeight = height ?? Math.round((width * ICON_ONLY.height) / ICON_ONLY.width);
    return (
      <Image
        src={ICON_ONLY.src}
        alt={alt}
        width={width}
        height={resolvedHeight}
        priority={priority}
        className={className}
        style={{ width: `${width}px`, height: "auto" }}
      />
    );
  }

  // Horizontal: icon (cropped square) + wordmark text rendered separately,
  // since the full lockup asset is a vertical (stacked) composition.
  if (orientation === "horizontal") {
    const iconSize = height ?? 36;
    return (
      <div
        className={className}
        style={{ display: "flex", alignItems: "center", gap: "10px" }}
      >
        <Image
          src={ICON_ONLY.src}
          alt=""
          width={iconSize}
          height={iconSize}
          priority={priority}
          style={{ width: `${iconSize}px`, height: `${iconSize}px`, objectFit: "contain" }}
        />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <span
            style={{
              fontFamily: "var(--font-geist-sans), sans-serif",
              fontSize: "16px",
              fontWeight: 800,
              color: "#0f172a",
              letterSpacing: "1px",
              lineHeight: 1.1,
            }}
          >
            SVIC
          </span>
          <span
            style={{
              fontFamily: "var(--font-geist-sans), sans-serif",
              fontSize: "8px",
              fontWeight: 600,
              color: "#64748b",
              letterSpacing: "0.5px",
              lineHeight: 1.1,
              textTransform: "uppercase",
              whiteSpace: "nowrap",
            }}
          >
            Group Of Companies
          </span>
        </div>
      </div>
    );
  }

  // Vertical (default): use the real full-lockup asset as a single image.
  const resolvedHeight = height ?? Math.round((width * FULL_LOGO.height) / FULL_LOGO.width);
  return (
    <Image
      src={FULL_LOGO.src}
      alt={alt}
      width={width}
      height={resolvedHeight}
      priority={priority}
      className={className}
      style={{ width: `${width}px`, height: "auto" }}
    />
  );
}
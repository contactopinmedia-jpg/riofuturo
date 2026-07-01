import * as React from "react";

/**
 * Compact pill label for status, certifications, or berry categories.
 */
export interface BadgeProps {
  children?: React.ReactNode;
  /** Semantic tone. Ignored when `berry` is set. */
  tone?: "neutral" | "navy" | "forest" | "lime" | "success" | "warning" | "danger";
  /** Filled instead of soft-tinted. */
  solid?: boolean;
  /** Render a fruit-category chip with a colored dot. */
  berry?: "strawberry" | "raspberry" | "blueberry" | "blackberry" | "cherry";
  /** Iconoir icon name (no prefix). */
  iconStart?: string;
  style?: React.CSSProperties;
}

export function Badge(props: BadgeProps): JSX.Element;

import * as React from "react";

/**
 * Headline figure block for company KPIs and facts.
 */
export interface StatProps {
  /** The big number, e.g. "8,500" or "100%". */
  value: React.ReactNode;
  /** Uppercase label under the number. */
  label: string;
  /** Optional smaller supporting line. */
  sub?: string;
  /** Iconoir icon name (no prefix) shown above the number. */
  icon?: string;
  align?: "left" | "center";
  tone?: "navy" | "forest" | "lime" | "ink";
  style?: React.CSSProperties;
}

export function Stat(props: StatProps): JSX.Element;

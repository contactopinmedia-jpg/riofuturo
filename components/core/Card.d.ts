import * as React from "react";

/**
 * Elevated content surface with optional media header and footer.
 *
 * @startingPoint section="Core" subtitle="Content card with media, eyebrow, title" viewport="700x420"
 */
export interface CardProps {
  children?: React.ReactNode;
  /** Image URL, or a custom React node, rendered as the media header. */
  media?: string | React.ReactNode;
  mediaHeight?: number;
  eyebrow?: string;
  title?: string;
  tone?: "default" | "soft" | "farm" | "inverse";
  /** Adds hover-lift for clickable cards. */
  interactive?: boolean;
  padding?: number;
  footer?: React.ReactNode;
  style?: React.CSSProperties;
}

export function Card(props: CardProps): JSX.Element;

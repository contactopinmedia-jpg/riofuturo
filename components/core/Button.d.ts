import * as React from "react";

/**
 * Primary action control for Río Futuro / Bueno Farms interfaces.
 *
 * @startingPoint section="Core" subtitle="Brand button — navy, forest, lime variants" viewport="700x150"
 */
export interface ButtonProps {
  children?: React.ReactNode;
  /** Visual style. `primary` = Río Futuro navy, `farm` = Bueno Farms green, `lime` = accent. */
  variant?: "primary" | "farm" | "lime" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  /** Iconoir icon name (without the `iconoir-` prefix) shown before the label. */
  iconStart?: string;
  /** Iconoir icon name shown after the label. */
  iconEnd?: string;
  disabled?: boolean;
  /** Stretch to fill the container width. */
  full?: boolean;
  type?: "button" | "submit" | "reset";
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  style?: React.CSSProperties;
}

export function Button(props: ButtonProps): JSX.Element;

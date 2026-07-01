import * as React from "react";

/**
 * Labelled text input with optional icon, helper, and error state.
 */
export interface InputProps {
  label?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  type?: string;
  /** Iconoir icon name (no prefix) rendered inside the field. */
  icon?: string;
  helper?: string;
  error?: string;
  disabled?: boolean;
  id?: string;
  style?: React.CSSProperties;
}

export function Input(props: InputProps): JSX.Element;

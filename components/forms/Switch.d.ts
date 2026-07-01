import * as React from "react";

/** On/off toggle — lime track when active. */
export interface SwitchProps {
  checked?: boolean;
  onChange?: (e: { target: { checked: boolean } }) => void;
  label?: React.ReactNode;
  disabled?: boolean;
  id?: string;
  style?: React.CSSProperties;
}

export function Switch(props: SwitchProps): JSX.Element;

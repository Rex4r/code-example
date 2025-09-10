import type ButtonElementVariant from "./ButtonElementVariant";

interface ButtonElementProps {
  text?: string;
  variant?: ButtonElementVariant;
  isDisabled?: boolean;
  handler?(): void;
}

export type { ButtonElementProps };

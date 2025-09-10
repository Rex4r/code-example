import type { ButtonElementProps } from '../ButtonElement/ButtonElementProps';

interface ModalWindowProps {
  image?: string;
  title?: string;
  textList?: Array<string>;
  buttonList?: Array<ButtonElementProps>;
}

export type { ModalWindowProps };

import type { ModalWindowProps } from '../ModalWindow/ModalWindowProps';
import type { PairsCardModel } from './PairsCardModel';
import type PairsModalName from './PairsModalName';

interface PairsState {
  currentLevel: number;
  maxLevel: number;
  cardList: Array<PairsCardModel>;
  revealCardIdList: Array<number>;
  selectedCardIdList: Array<number>;
  lockCards: boolean;
  modalWindow: ModalWindowProps;
  activeModal: PairsModalName | null;
  totalScore: number;
  tryCost: number;
  gameComplete: boolean;
}

export type { PairsState };

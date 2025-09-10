import type { ModalWindowProps } from '../ModalWindow/ModalWindowProps';
import type { OnscreenKeyboardKnownLatters } from './OnscreenKeyboard/OnscreenKeyboardKnownLatters';
import type WordleModalName from './WordleModalName';

interface WordleState {
  secretWord: string;
  attempts: Array<{
    word: string;
    isChecked: boolean;
  }>;
  knownLatters: OnscreenKeyboardKnownLatters;
  currentAttempt: number;
  latterInWord: number;
  isSubmitAvalable: boolean;
  modalWindow: ModalWindowProps;
  activeModal: WordleModalName | null;
  totalScore: number;
  tryCost: number;
  gameComplete: boolean;
}

export type { WordleState };

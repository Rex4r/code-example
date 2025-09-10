import type { ModalWindowProps } from '../ModalWindow/ModalWindowProps';
import type { MelodySong } from './MelodyLevels';
import type MelodyModalName from './MelodyModalName';

interface MelodyState {
  currentLevel: number;
  maxLevel: number;
  isListening: boolean;
  activeNote: number | null;
  currentSong: MelodySong | null;
  modalWindow: ModalWindowProps;
  activeModal: MelodyModalName | null;
  melodySequense: string;
  userSequense: string;
  songProgress: number;
  songDuration: number;
  totalScore: number;
  tryCost: number;
  gameComplete: boolean;
}

export type { MelodyState };

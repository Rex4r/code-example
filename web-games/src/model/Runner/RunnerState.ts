import type { ModalWindowProps } from '../ModalWindow/ModalWindowProps';
import type RunnerModalName from './RunnerModalName';

interface RunnerState {
  currentLevel: number;
  score: number;
  mode: 'levels' | 'infinite';
  modalWindow: ModalWindowProps;
  activeModal: RunnerModalName | null;
  totalScore: number;
  tryCost: number;
  gameComplete: boolean;
}

export type { RunnerState };

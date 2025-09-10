interface MelodyNote {
  note: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
  duration: number;
  interval: number;
}

type MelodySong = Array<MelodyNote>;

type MelodyLevels = Record<number, MelodySong>;

export type { MelodyNote, MelodySong, MelodyLevels };

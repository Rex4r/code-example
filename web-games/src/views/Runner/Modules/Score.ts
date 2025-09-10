import type { RunnerState } from '@/model/Runner/RunnerState';

const HIGH_SCORE_KEY = 'highScore';

export default class Score {
  private state: RunnerState;

  constructor(state: RunnerState) {
    this.state = state;
  }

  update(frameTimeDelta: number) {
    this.state.score += frameTimeDelta * 0.02;
  }

  reset() {
    this.state.score = 0;
  }

  setHighScore() {
    const highScore = Number(localStorage.getItem(HIGH_SCORE_KEY));

    if (this.state.score > highScore) {
      localStorage.setItem(HIGH_SCORE_KEY, `${Math.floor(this.state.score)}`);
    }
  }
}

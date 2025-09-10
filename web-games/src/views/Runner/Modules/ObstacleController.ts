import type { RunnerState } from '@/model/Runner/RunnerState';
import Obstacle from './Obstacle';
import type Player from './Player';

const OBSTACLE_INTERVAL_MIN_MAP: Record<number, number> = {
  1: 500,
  2: 500,
  3: 400,
  4: 300,
};

const OBSTACLE_INTERVAL_MAX_MAP: Record<number, number> = {
  1: 2000,
  2: 2000,
  3: 1750,
  4: 1500,
};

const OBSTACLE_AIR_CHANSE_MAP: Record<number, number> = {
  1: 0,
  2: 30,
  3: 40,
  4: 50,
};

export default class ObstacleController {
  private ctx: CanvasRenderingContext2D;
  private canvas: HTMLCanvasElement;
  private speed: number;
  private scaleRatio: number;
  private obstacleImages: Array<{
    image: HTMLImageElement;
    width: number;
    height: number;
    type: 'ground' | 'air';
  }>;
  private state: RunnerState;

  nextObstacleInterval = 0;
  obstacle: Array<Obstacle> = [];

  constructor(
    ctx: CanvasRenderingContext2D,
    obstacleImages: Array<{
      image: HTMLImageElement;
      width: number;
      height: number;
      type: 'ground' | 'air';
    }>,
    scaleRatio: number,
    speed: number,
    state: RunnerState,
  ) {
    this.ctx = ctx;
    this.canvas = ctx.canvas;
    this.obstacleImages = obstacleImages;
    this.scaleRatio = scaleRatio;
    this.speed = speed;
    this.state = state;

    this.setNextObstacleTime();
  }

  setNextObstacleTime() {
    const num = this.getRandomNumber(
      OBSTACLE_INTERVAL_MIN_MAP[this.state.currentLevel],
      OBSTACLE_INTERVAL_MAX_MAP[this.state.currentLevel],
    );

    this.nextObstacleInterval = num;
  }

  getRandomNumber(min: number, max: number) {
    return Math.floor(Math.random() * (max - min + 1) + min);
  }

  createObstacle(type: 'ground' | 'air') {
    const obstacleImages = this.obstacleImages.filter(
      obstacle => obstacle.type === type,
    );
    const index = this.getRandomNumber(0, obstacleImages.length - 1);
    const obstacleImage = obstacleImages[index];
    const yD = type === 'ground' ? 20 : this.getRandomNumber(50, 70);
    const x = this.canvas.width * 1.5;
    const y = this.canvas.height - obstacleImage.height - yD * this.scaleRatio;
    const obstacle = new Obstacle(
      this.ctx,
      x,
      y,
      obstacleImage.width,
      obstacleImage.height,
      obstacleImage.image,
      type
    );

    this.obstacle.push(obstacle);
  }

  update(gameSpeed: number, frameTimeDelta: number) {
    if (this.nextObstacleInterval <= 0) {
      const isAirObstacle =
        this.getRandomNumber(1, 100) <
        OBSTACLE_AIR_CHANSE_MAP[this.state.currentLevel];
      this.createObstacle(isAirObstacle ? 'air' : 'ground');
      this.setNextObstacleTime();
    }

    this.nextObstacleInterval -= frameTimeDelta;

    this.obstacle.forEach(obstacle => {
      obstacle.update(this.speed, gameSpeed, frameTimeDelta, this.scaleRatio);
    });

    this.obstacle = this.obstacle.filter(
      obstacle => obstacle.x > -obstacle.width,
    );
  }

  draw() {
    this.obstacle.forEach(obstacle => obstacle.draw());
  }

  collideWith(player: Player) {
    return this.obstacle.some(obstacle => obstacle.collideWith(player));
  }

  reset() {
    this.obstacle = [];
  }
}

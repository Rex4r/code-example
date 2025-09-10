import type Player from './Player';

export default class Obstacle {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  x: number;
  y: number;
  image: HTMLImageElement;
  type: string;

  constructor(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    width: number,
    height: number,
    image: HTMLImageElement,
    type: string,
  ) {
    this.ctx = ctx;
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.image = image;
    this.type = type;
  }

  update(
    speed: number,
    gameSpeed: number,
    frameTimeDelta: number,
    scaleRatio: number,
  ) {
    this.x -= speed * gameSpeed * frameTimeDelta * scaleRatio;
  }

  draw() {
    this.ctx.drawImage(this.image, this.x, this.y, this.width, this.height);
  }

  collideWith(player: Player) {
    const adjustBy = this.type === 'ground' ? 1.3 : 1.05;
    
    if (
      player.x < this.x + this.width / adjustBy &&
      player.x + player.width / adjustBy > this.x &&
      player.y < this.y + this.height / adjustBy &&
      player.height + player.y / adjustBy > this.y
    ) {
      return true;
    } else {
      return false;
    }
  }
}

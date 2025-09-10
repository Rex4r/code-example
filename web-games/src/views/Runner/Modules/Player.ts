import type { Ref } from 'vue';

import RunnerGameService from '../RunnerGameService';

import standingStillImage from '@/assets/images/runner/eleph/stand.svg';
import runImage1 from '@/assets/images/runner/eleph/run1.svg';
import runImage2 from '@/assets/images/runner/eleph/run2.svg';
import jumpImage from '@/assets/images/runner/eleph/jump.svg';
import slideImage from '@/assets/images/runner/eleph/slide.svg';

const WALK_ANIMATION_TIMER = 200;

export default class Player {
  width: number;
  height: number;
  stayWidth: number;
  stayHeight: number;
  slideWidth: number;
  slideHeight: number;
  x: number;
  y: number;
  private ctx: CanvasRenderingContext2D;
  private canvas: HTMLCanvasElement;
  private minJumpHeight: number;
  private maxJumpHeight: number;
  private scaleRatio: number;
  private yStandingPosition: number;
  private ySlidePosition: number;
  private image: HTMLImageElement;
  private standingStillImage: HTMLImageElement = new Image();
  private slideImage: HTMLImageElement = new Image();
  private jumpImage: HTMLImageElement = new Image();
  private runImage1: HTMLImageElement = new Image();
  private runImage2: HTMLImageElement = new Image();
  private runImages: Array<HTMLImageElement> = [];
  private walkAnimationTimer = WALK_ANIMATION_TIMER;

  private buttonUp: Ref<HTMLElement>;
  private buttonDown: Ref<HTMLElement>;

  private jumpPressed = false;
  private jumpInProgress = false;
  private falling = false;
  private JUMP_SPEED = 0.6;
  private GRAVITY = 0.3;

  private slidePressed = false;
  private slideInProgress = false;

  private runnerGameService: RunnerGameService;

  constructor(
    ctx: CanvasRenderingContext2D,
    stayWidth: number,
    stayHeight: number,
    slideWidth: number,
    slideHeight: number,
    minJumpHeight: number,
    maxJumpHeight: number,
    scaleRatio: number,
    buttonUp: Ref<HTMLElement>,
    buttonDown: Ref<HTMLElement>,
    runnerGameService: RunnerGameService,
  ) {
    this.ctx = ctx;
    this.canvas = ctx.canvas;
    this.width = stayWidth;
    this.height = stayHeight;
    this.stayWidth = stayWidth;
    this.stayHeight = stayHeight;
    this.slideWidth = slideWidth;
    this.slideHeight = slideHeight;
    this.minJumpHeight = minJumpHeight;
    this.maxJumpHeight = maxJumpHeight;
    this.scaleRatio = scaleRatio;
    this.buttonUp = buttonUp;
    this.buttonDown = buttonDown;
    this.runnerGameService = runnerGameService;

    this.x = 10 * scaleRatio;
    this.yStandingPosition =
      this.canvas.height - this.stayHeight - 20 * scaleRatio;
    this.ySlidePosition =
      this.canvas.height - this.slideHeight - 20 * scaleRatio;
    this.y = this.yStandingPosition;

    this.standingStillImage.src = standingStillImage;
    this.slideImage.src = slideImage;
    this.jumpImage.src = jumpImage;
    this.runImage1.src = runImage1;
    this.runImage2.src = runImage2;
    this.image = this.standingStillImage;

    this.runImages.push(this.runImage1);
    this.runImages.push(this.runImage2);

    //interface control
    this.buttonUp.value.removeEventListener('mousedown', this.jumpStart);
    this.buttonUp.value.removeEventListener('mouseup', this.jumpEnd);

    this.buttonUp.value.addEventListener('mousedown', this.jumpStart);
    this.buttonUp.value.addEventListener('mouseup', this.jumpEnd);

    this.buttonDown.value.removeEventListener('mousedown', this.slideStart);
    this.buttonDown.value.removeEventListener('mouseup', this.slideEnd);

    this.buttonDown.value.addEventListener('mousedown', this.slideStart);
    this.buttonDown.value.addEventListener('mouseup', this.slideEnd);

    //keyboard
    window.removeEventListener('keydown', this.keydown);
    window.removeEventListener('keyup', this.keyup);

    window.addEventListener('keydown', this.keydown);
    window.addEventListener('keyup', this.keyup);

    //touch
    this.buttonUp.value.removeEventListener('touchstart', this.jumpStart);
    this.buttonUp.value.removeEventListener('touchend', this.jumpEnd);

    this.buttonUp.value.addEventListener('touchstart', this.jumpStart);
    this.buttonUp.value.addEventListener('touchend', this.jumpEnd);

    this.buttonDown.value.removeEventListener('touchstart', this.slideStart);
    this.buttonDown.value.removeEventListener('touchend', this.slideEnd);

    this.buttonDown.value.addEventListener('touchstart', this.slideStart);
    this.buttonDown.value.addEventListener('touchend', this.slideEnd);
  }

  private jumpStart = () => {
    this.jumpPressed = true;
  };

  private jumpEnd = () => {
    this.jumpPressed = false;
  };

  private slideStart = () => {
    this.slidePressed = true;
  };

  private slideEnd = () => {
    this.slidePressed = false;
  };

  keydown = (event: KeyboardEvent) => {
    if (['ArrowUp', 'Space'].includes(event.code)) {
      this.jumpStart();
    }

    if (event.code === 'ArrowDown') {
      this.slideStart();
    }
  };

  keyup = (event: KeyboardEvent) => {
    if (['ArrowUp', 'Space'].includes(event.code)) {
      this.jumpEnd();
    }

    if (event.code === 'ArrowDown') {
      this.slideEnd();
    }
  };

  update(gameSpeed: number, frameTimeDelta: number) {
    this.run(gameSpeed, frameTimeDelta);

    if (this.jumpInProgress) {
      this.image = this.jumpImage;
    } else if (this.slideInProgress) {
      this.image = this.slideImage;
    }

    this.jump(frameTimeDelta);
    this.slide();
  }

  jump(frameTimeDelta: number) {
    if (this.jumpPressed && !this.slideInProgress) {
      if (!this.jumpInProgress) {
        this.runnerGameService.playAudio('up');
      }

      this.jumpInProgress = true;
    }

    if (this.jumpInProgress && !this.falling) {
      if (
        this.y > this.canvas.height - this.minJumpHeight ||
        (this.y > this.canvas.height - this.maxJumpHeight && this.jumpPressed)
      ) {
        this.y -= this.JUMP_SPEED * frameTimeDelta * this.scaleRatio;
      } else {
        this.falling = true;
      }
    } else {
      if (this.y < this.yStandingPosition) {
        this.y += this.GRAVITY * frameTimeDelta * this.scaleRatio;
        if (this.y + this.height > this.canvas.height) {
          this.y = this.yStandingPosition;
        }
      } else {
        this.falling = false;
        this.jumpInProgress = false;
      }
    }
  }

  slide() {
    if (!this.jumpInProgress) {
      if (this.slidePressed) {
        if (!this.slideInProgress) {
          this.runnerGameService.playAudio('down');
        }

        this.slideInProgress = true;
        this.y = this.ySlidePosition;
        this.width = this.slideWidth;
        this.height = this.slideHeight;
      } else {
        if (this.image === this.slideImage) {
          this.image = this.runImages[1];
        }

        this.slideInProgress = false;
        this.y = this.yStandingPosition;
        this.width = this.stayWidth;
        this.height = this.stayHeight;
      }
    }
  }

  run(gameSpeed: number, frameTimeDelta: number) {
    if (this.walkAnimationTimer <= 0) {
      if (this.image === this.runImages[0]) {
        this.image = this.runImages[1];
      } else {
        this.image = this.runImages[0];
      }
      this.walkAnimationTimer = WALK_ANIMATION_TIMER;
    }
    this.walkAnimationTimer -= frameTimeDelta * gameSpeed;
  }

  reset() {
    this.image = this.standingStillImage;
    this.y = this.yStandingPosition;
    this.falling = false;
    this.jumpInProgress = false;
  }

  draw() {
    this.ctx.drawImage(this.image, this.x, this.y, this.width, this.height);
  }
}

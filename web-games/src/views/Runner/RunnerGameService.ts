import { reactive, type Ref } from 'vue';
import type { Router } from 'vue-router';

import ButtonElementVariant from '@/model/ButtonElement/ButtonElementVariant';
import RunnerModalName from '@/model/Runner/RunnerModalName';

import type { ModalWindowProps } from '@/model/ModalWindow/ModalWindowProps';
import type { RunnerState } from '@/model/Runner/RunnerState';

import elephHappyImg from '@/assets/images/runner/eleph-happy.png';
import elephSadImg from '@/assets/images/runner/eleph-sad.png';

import obstacleGround1Img from '@/assets/images/runner/obstacle/ground1.svg';
import obstacleGround2Img from '@/assets/images/runner/obstacle/ground2.svg';
import obstacleGround3Img from '@/assets/images/runner/obstacle/ground3.svg';
import obstacleAir1Img from '@/assets/images/runner/obstacle/air1.svg';
import obstacleAir2Img from '@/assets/images/runner/obstacle/air2.svg';
import obstacleAir3Img from '@/assets/images/runner/obstacle/air3.svg';
import standingStillImage from '@/assets/images/runner/eleph/stand.svg';
import runImage1 from '@/assets/images/runner/eleph/run1.svg';
import runImage2 from '@/assets/images/runner/eleph/run2.svg';
import jumpImage from '@/assets/images/runner/eleph/jump.svg';
import groundImg from '@/assets/images/runner/ground.png';

import musicDown from '@assets/sounds/runner/runner-down.mp3';
import musicLvlUp from '@assets/sounds/runner/runner-lvl-up.mp3';
import musicUp from '@assets/sounds/runner/runner-up.mp3';
import musicSucceed from '@assets/sounds/runner/runner-succeed.mp3';

import Player from './Modules/Player';
import Ground from './Modules/Ground';
import ObstacleController from './Modules/ObstacleController';
import Score from './Modules/Score';

const GAME_SPEED_START = 1; // 1.0
const GAME_SPEED_INCREMENT_MAP: Record<number, number> = {
  1: 0,
  2: 0.00001,
  3: 0.000015,
  4: 0.00002,
};

const LEVELS_BORDERS_MAP: Record<number, number> = {
  1: 1000,
  2: 3000,
  3: 5000,
};

const GAME_WIDTH = 412;
const GAME_HEIGHT = 183;
const PLAYER_WIDTH = 44;
const PLAYER_HEIGHT = 55;
const PLAYER_SLIDE_WIDTH = 55;
const PLAYER_SLIDE_HEIGHT = 30;
const MAX_JUMP_HEIGHT = GAME_HEIGHT;
const MIN_JUMP_HEIGHT = GAME_HEIGHT;
const GROUND_WIDTH = 2060;
const GROUND_HEIGHT = 183;
const OBSTACLES_SPEED = 0.5;
const GROUND_SPEED = OBSTACLES_SPEED / 2;

const OBSTACLE_CONFIG: Array<{
  image: string;
  width: number;
  height: number;
  type: 'ground' | 'air';
}> = [
  { width: 45, height: 45, image: obstacleGround1Img, type: 'ground' },
  { width: 45, height: 45, image: obstacleGround2Img, type: 'ground' },
  { width: 45, height: 45, image: obstacleGround3Img, type: 'ground' },
  { width: 60, height: 60, image: obstacleAir1Img, type: 'air' },
  { width: 60, height: 60, image: obstacleAir2Img, type: 'air' },
  { width: 60, height: 60, image: obstacleAir3Img, type: 'air' },
];

// to refact

class RunnerGameService {
  private state?: RunnerState;

  private canvas?: HTMLCanvasElement;

  private ctx?: CanvasRenderingContext2D;

  private router: Router;

  private buttonUp: Ref<HTMLElement>;

  private buttonDown: Ref<HTMLElement>;

  private readonly initialState: RunnerState = {
    currentLevel: 1,
    score: 0,
    totalScore: 0,
    tryCost: 0,
    modalWindow: {},
    activeModal: null,
    mode: 'levels',
    gameComplete: false,
  };

  private audioContext = new window.AudioContext();
  private audioBuffers: { [key: string]: AudioBuffer } = {};

  private readonly modalWindowContentMap: Record<
    RunnerModalName,
    ModalWindowProps
  > = {
    back: {
      image: elephHappyImg,
      title: 'Хотите выйти из игры?',
      buttonList: [
        {
          text: 'Остаться',
          handler: () => {
            this.hideModal();
          },
        },
        {
          text: 'Выйти в меню',
          variant: ButtonElementVariant.OUTLINE,
          handler: () => {
            if (this.router) {
              this.router.push({ name: 'menu' });
            }
          },
        },
      ],
    },
    info: {
      image: elephHappyImg,
      title: 'Правила игры',
      textList: [
        'Энергией этот мир наполняет Слоник Ран, которому не сидится на месте: каждый день он спешит на поиск приключений. ',
        'Вот и сегодня Ран ждёт новый вызов. Чтобы помочь ему, доберись до финиша, избегая ловушек и перепрыгивая через препятствия!',
        'Быстрая реакция и ловкость — твои лучшие помощники в этой игре! ',
        'Погнали?!',
      ],
      buttonList: [
        {
          text: 'Теперь понятно!',
          handler: () => {
            this.hideModal();
          },
        },
      ],
    },
    successInfinite: {
      image: elephHappyImg,
      title: 'Отличная работа! 🎉',
      textList: [
        'Ты набрал %SCORE% очков!',
        'Твоя реакция и ловкость впечатляют! Готов к новому вызову?',
      ],
      buttonList: [
        {
          text: 'Играть заново',
          handler: () => {
            this.hideModal();

            this.restart();
            this.waitingToStart = true;
          },
        },
        {
          text: 'В МЕНЮ',
          variant: ButtonElementVariant.OUTLINE,
          handler: () => {
            if (this.router) {
              this.router.push({ name: 'menu' });
            }
          },
        },
      ],
    },
    successLevels: {
      image: elephHappyImg,
      title: 'Отличная работа! 🎉',
      textList: [
        'Отлично справились!',
        'Слоник Ран завидует твоей ловкости и реакции!',
        'Готов к новому вызову?'
      ],
      buttonList: [
        {
          text: 'ИГРАТЬ ЗАНОВО',
          handler: () => {
            this.hideModal();

            this.restart();
            this.waitingToStart = true;
          },
        },
        {
          text: 'В МЕНЮ',
          variant: ButtonElementVariant.OUTLINE,
          handler: () => {
            if (this.router) {
              this.router.push({ name: 'menu' });
            }
          },
        },
      ],
    },
    fail: {
      image: elephSadImg,
      title: 'Слоник столкнулся с преградой',
      textList: [],
      buttonList: [
        {
          text: 'ПОПРОБОВАТЬ ЕЩЕ РАЗ',
          handler: () => {
            this.hideModal();

            this.restart();
            this.waitingToStart = true;
          },
        },
        {
          text: 'В МЕНЮ',
          variant: ButtonElementVariant.OUTLINE,
          handler: () => {
            if (this.router) {
              this.router.push({ name: 'menu' });
            }
          },
        },
      ],
    },
  };

  private preloadImage(img: string) {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = img;

    document.head.appendChild(link);
  }

  private async loadAudioBuffer(relativePath: string): Promise<AudioBuffer> {
    //const loadAudioBuffer = async (relativePath: string): Promise<AudioBuffer> => {
    const response = await fetch(relativePath);
    if (!response.ok) {
      throw new Error(`Failed to load audio file: ${relativePath}`);
    }
    const arrayBuffer = await response.arrayBuffer();
    return await this.audioContext.decodeAudioData(arrayBuffer);
  }

  private async preloadAudio(): Promise<void> {
    try {
      let buffer = await this.loadAudioBuffer(musicDown);
      this.audioBuffers['down'] = buffer;

      buffer = await this.loadAudioBuffer(musicLvlUp);
      this.audioBuffers['lvlUp'] = buffer;

      buffer = await this.loadAudioBuffer(musicUp);
      this.audioBuffers['up'] = buffer;

      buffer = await this.loadAudioBuffer(musicSucceed);
      this.audioBuffers['succeed'] = buffer;
    } catch (error) {
      throw new Error(`Failed to load audio: ${error}`);
    }
  }

  //Game Objects
  private player?: Player;

  private ground?: Ground;

  private obstacleController?: ObstacleController;

  private score?: Score;

  private scaleRatio = 1;

  private previousTime = 0;

  private gameSpeed = GAME_SPEED_START;

  private gameOver = false;

  private isWin = false;

  private hasAddedEventListenersForRestart = false;

  private waitingToStart = true;

  constructor(
    router: Router,
    buttonUp: Ref<HTMLElement>,
    buttonDown: Ref<HTMLElement>,
  ) {
    this.router = router;
    this.buttonUp = buttonUp;
    this.buttonDown = buttonDown;

    this.preloadImage(elephHappyImg);
    this.preloadImage(elephSadImg);
    this.preloadImage(obstacleGround1Img);
    this.preloadImage(obstacleGround2Img);
    this.preloadImage(obstacleGround3Img);
    this.preloadImage(obstacleAir1Img);
    this.preloadImage(obstacleAir2Img);
    this.preloadImage(obstacleAir3Img);
    this.preloadImage(standingStillImage);
    this.preloadImage(runImage1);
    this.preloadImage(runImage2);
    this.preloadImage(jumpImage);
    this.preloadImage(groundImg);
    this.preloadAudio();
  }

  initState(): RunnerState {
    if (!this.state) {
      this.state = reactive<RunnerState>(
        JSON.parse(JSON.stringify(this.initialState)),
      );
      const storedLevel = localStorage.getItem('runnerCurrentLevel');
      this.state.currentLevel = storedLevel ? parseInt(storedLevel, 10) : 1;
      this.state.score = LEVELS_BORDERS_MAP[this.state.currentLevel - 1] ?? 0;
    }

    return this.state;
  }

  initCanvas(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d') as CanvasRenderingContext2D;
  }

  private deepClone<T>(obj: T): T {
    // Если obj не является объектом или массивом, верните его как есть (например, если это функция).
    if (obj === null || typeof obj !== 'object') {
      return obj;
    }

    // Создайте копию объекта или массива
    // @ts-expect-error create empty copy of obj
    const copy: T = Array.isArray(obj) ? [] : {};

    for (const key in obj) {
      // Проверка hasOwnProperty для исключения свойств прототипа
      if (obj.hasOwnProperty(key)) {
        // Рекурсивно копируем каждое свойство
        copy[key] = this.deepClone(obj[key]);
      }
    }

    return copy as T;
  }

  showModal(modalName: RunnerModalName) {
    if (!this.state) {
      throw new Error('State not initialized. Call initState method first.');
    }

    this.state.modalWindow = this.deepClone<ModalWindowProps>(
      this.modalWindowContentMap[modalName],
    );

    if (modalName === RunnerModalName.SUCCESS_INFINITE) {
      const indexScore = this.state.modalWindow.textList?.findIndex(text =>
        text.includes('%SCORE%'),
      );

      if (
        typeof indexScore === 'number' &&
        indexScore > -1 &&
        this.state.modalWindow.textList?.[indexScore]
      ) {
        this.state.modalWindow.textList[indexScore] =
          this.state.modalWindow.textList[indexScore].replace(
            '%SCORE%',
            new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 }).format(
              this.state.score,
            ),
          );
      }
    }

    this.state.activeModal = modalName;
  }

  hideModal() {
    if (!this.state) {
      throw new Error('State not initialized. Call initState method first.');
    }

    this.state.modalWindow = {};
    this.state.activeModal = null;
  }

  playAudio(name: string) {
    const buffer = this.audioBuffers[name];
    if (buffer) {
      const source = this.audioContext.createBufferSource();
      source.buffer = buffer;
      source.connect(this.audioContext.destination);
      source.start();
    } else {
      throw new Error(`${name} audio not loaded.`);
    }
  }

  // GAME

  private getScaleRatio() {
    if (document.documentElement.clientWidth > 600) {
      return 1;
    }

    const screenHeight = Math.min(
      window.innerHeight,
      document.documentElement.clientHeight,
    );

    const screenWidth = Math.min(
      window.innerWidth,
      document.documentElement.clientWidth,
    );

    //window is wider than the game width
    if (screenWidth / screenHeight < GAME_WIDTH / GAME_HEIGHT) {
      return screenWidth / GAME_WIDTH;
    } else {
      return screenHeight / GAME_HEIGHT;
    }
  }

  private createSprites() {
    if (!this.state) {
      throw new Error('State not initialized. Call initState method first.');
    }

    if (!this.canvas || !this.ctx) {
      throw new Error('Canvas not initialized. Call initCanvas method first.');
    }

    const playerWidthInGame = PLAYER_WIDTH * this.scaleRatio;
    const playerHeightInGame = PLAYER_HEIGHT * this.scaleRatio;
    const playerSlideWidthInGame = PLAYER_SLIDE_WIDTH * this.scaleRatio;
    const playerSlideHeightInGame = PLAYER_SLIDE_HEIGHT * this.scaleRatio;
    const minJumpHeightInGame = MIN_JUMP_HEIGHT * this.scaleRatio;
    const maxJumpHeightInGame = MAX_JUMP_HEIGHT * this.scaleRatio;

    const groundWidthInGame = GROUND_WIDTH * this.scaleRatio;
    const groundHeightInGame = GROUND_HEIGHT * this.scaleRatio;

    this.player = new Player(
      this.ctx,
      playerWidthInGame,
      playerHeightInGame,
      playerSlideWidthInGame,
      playerSlideHeightInGame,
      minJumpHeightInGame,
      maxJumpHeightInGame,
      this.scaleRatio,
      this.buttonUp,
      this.buttonDown,
      this,
    );

    this.ground = new Ground(
      this.ctx,
      groundWidthInGame,
      groundHeightInGame,
      GROUND_SPEED,
      this.scaleRatio,
    );

    const obstacleImages = OBSTACLE_CONFIG.map(obstacle => {
      const image = new Image();

      image.src = obstacle.image;

      return {
        image: image,
        width: obstacle.width * this.scaleRatio,
        height: obstacle.height * this.scaleRatio,
        type: obstacle.type,
      };
    });

    this.obstacleController = new ObstacleController(
      this.ctx,
      obstacleImages,
      this.scaleRatio,
      OBSTACLES_SPEED,
      this.state,
    );

    this.score = new Score(this.state);
  }

  setScreen = () => {
    if (!this.canvas || !this.ctx) {
      throw new Error('Canvas not initialized. Call initCanvas method first.');
    }

    this.scaleRatio = this.getScaleRatio();
    this.canvas.width = GAME_WIDTH * this.scaleRatio;
    this.canvas.height = GAME_HEIGHT * this.scaleRatio;
    this.createSprites();
  };

  private setupGameReset() {
    if (!this.hasAddedEventListenersForRestart) {
      this.hasAddedEventListenersForRestart = true;

      setTimeout(() => {
        window.addEventListener('keyup', this.restart, { once: true });
        window.addEventListener('touchstart', this.restart, { once: true });
      }, 1000);
    }
  }

  restart = () => {
    if (!this.state) {
      throw new Error('State not initialized. Call initState method first.');
    }

    if (
      !this.ground ||
      !this.obstacleController ||
      !this.player ||
      !this.score
    ) {
      const modules = [];

      if (!this.ground) {
        modules.push('ground');
      }

      if (!this.obstacleController) {
        modules.push('obstacleController');
      }

      if (!this.player) {
        modules.push('player');
      }

      if (!this.score) {
        modules.push('score');
      }

      throw new Error(`Modules '${modules.join(', ')}' is not init`);
    }

    if (
      (!this.gameOver && !this.waitingToStart) ||
      this.state.activeModal !== null
    ) {
      return;
    }

    // @ts-expect-error TS не видит ym
    ym(99025069, 'reachGoal', 'runner-start', {
      mode: this.state.mode,
    });

    //this.state.currentLevel = 1;
    const storedLevel = localStorage.getItem('runnerCurrentLevel');
    this.state.currentLevel = storedLevel ? parseInt(storedLevel, 10) : 1;
    this.state.score = LEVELS_BORDERS_MAP[this.state.currentLevel - 1] ?? 0;
    this.hasAddedEventListenersForRestart = false;
    this.gameOver = false;
    this.waitingToStart = false;
    this.ground.reset();
    this.player.reset();
    this.obstacleController.reset();
    this.gameSpeed = GAME_SPEED_START;
  };

  private updateGameSpeed(frameTimeDelta: number) {
    if (!this.state) {
      throw new Error('State not initialized. Call initState method first.');
    }

    if (this.state.mode === 'infinite') {
      this.gameSpeed +=
        frameTimeDelta * GAME_SPEED_INCREMENT_MAP[this.state.currentLevel];
    }
  }

  private updateLevel() {
    if (!this.state) {
      throw new Error('State not initialized. Call initState method first.');
    }

    if (
      this.state.currentLevel === 1 &&
      this.state.score >= LEVELS_BORDERS_MAP[1] &&
      this.state.score < LEVELS_BORDERS_MAP[2]
    ) {
      this.playAudio('lvlUp');
      this.state.currentLevel = 2;
      localStorage.setItem('runnerCurrentLevel', `${this.state.currentLevel}`);

      // @ts-expect-error TS не видит ym
      ym(99025069, 'reachGoal', 'runner-level_pass', {
        level: this.state.currentLevel,
      });
    } else if (
      this.state.currentLevel === 2 &&
      this.state.score >= LEVELS_BORDERS_MAP[2] &&
      this.state.score < LEVELS_BORDERS_MAP[3]
    ) {
      this.playAudio('lvlUp');
      // @ts-expect-error TS не видит ym
      ym(99025069, 'reachGoal', 'runner-level_pass', {
        level: this.state.currentLevel,
      });
      this.state.currentLevel = 3;
      localStorage.setItem('runnerCurrentLevel', `${this.state.currentLevel}`);
    } else if (
      this.state.currentLevel === 3 &&
      this.state.score >= LEVELS_BORDERS_MAP[3]
    ) {
      if (this.state.mode === 'levels') {
        this.gameOver = true;
        this.isWin = true;
        this.state.mode = 'infinite';
        this.playAudio('succeed');
        // @ts-expect-error TS не видит ym
        ym(99025069, 'reachGoal', 'runner-level_pass', {
          level: this.state.currentLevel,
        });
        this.state.currentLevel = 4;
        localStorage.setItem('runnerMode', 'infinite');
        localStorage.setItem(
          'runnerCurrentLevel',
          `${this.state.currentLevel}`,
        );
        this.state.gameComplete = true;
        localStorage.setItem('runnerTotalScore', `${this.state.totalScore}`);
        localStorage.setItem('runnerGameComplete', '1');
      } else {
        this.state.currentLevel = 4;
        this.playAudio('lvlUp');
      }
    }
  }

  private clearScreen() {
    if (!this.canvas || !this.ctx) {
      throw new Error('Canvas not initialized. Call initCanvas method first.');
    }

    this.ctx.fillStyle = 'white';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
  }

  gameLoop = (currentTime: number) => {
    if (!this.state) {
      throw new Error('State not initialized. Call initState method first.');
    }

    if (
      !this.ground ||
      !this.obstacleController ||
      !this.player ||
      !this.score
    ) {
      throw new Error('Module is not init');
    }

    if (this.previousTime === null) {
      this.previousTime = currentTime;
      requestAnimationFrame(this.gameLoop);
      return;
    }
    const frameTimeDelta = currentTime - this.previousTime;
    this.previousTime = currentTime;

    this.clearScreen();

    if (!this.gameOver && !this.waitingToStart) {
      //Update game objects
      this.ground.update(this.gameSpeed, frameTimeDelta);
      this.obstacleController.update(this.gameSpeed, frameTimeDelta);
      this.player.update(this.gameSpeed, frameTimeDelta);
      this.score.update(frameTimeDelta);
      this.updateLevel();
      this.updateGameSpeed(frameTimeDelta);
    }

    if (!this.gameOver && this.obstacleController.collideWith(this.player)) {
      if (!this.state.gameComplete){
        this.state.totalScore = this.state.totalScore - this.state.tryCost;
        if (this.state.totalScore < 0) {
          this.state.totalScore = 0;
        }

        localStorage.setItem('runnerTotalScore', `${this.state.totalScore}`);
      }

      this.gameOver = true;
      this.setupGameReset();
      this.score.setHighScore();
    }

    //Draw game objects
    this.ground.draw();
    this.obstacleController.draw();
    this.player.draw();

    if (this.gameOver && this.state.activeModal === null) {
      if (this.state.mode === 'levels') {
        const savedScore = parseInt(
          localStorage.getItem('runnerScore') ?? '0',
          10,
        );

        if (this.state.score > savedScore) {
          localStorage.setItem(
            'runnerScore',
            Math.floor(this.state.score).toString(),
          );
        }

        if (this.isWin) {
          this.showModal(RunnerModalName.SUCCESS_LEVELS);
        } else {
          this.showModal(RunnerModalName.FAIL);

          // @ts-expect-error TS не видит ym
          ym(99025069, 'reachGoal', 'runner-fail', {
            mode: 'levels',
            points: Math.round(this.state.score),
            points_thousand: Math.floor(this.state.score / 1000) * 1000,
          });
        }
      } else {
        this.showModal(RunnerModalName.SUCCESS_INFINITE);

        // @ts-expect-error TS не видит ym
        ym(99025069, 'reachGoal', 'runner-fail', {
          mode: 'infinite',
          points: Math.round(this.state.score),
          points_thousand: Math.floor(this.state.score / 1000) * 1000,
        });
      }
    }

    requestAnimationFrame(this.gameLoop);
  };
}

export default RunnerGameService;

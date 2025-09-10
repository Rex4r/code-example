import { reactive, type Ref } from 'vue';
import type { Router } from 'vue-router';

import ButtonElementVariant from '@/model/ButtonElement/ButtonElementVariant';
import MelodyModalName from '@/model/Melody/MelodyModalName';

import type { ModalWindowProps } from '@/model/ModalWindow/ModalWindowProps';
import type { MelodyState } from '@/model/Melody/MelodyState';
import type { MelodyLevels } from '@/model/Melody/MelodyLevels';

import elephHappyImg from '@/assets/images/melody/eleph-happy.png';

class MelodyGameService {
  private state?: MelodyState;

  private router: Router;

  private musicMap: Record<string, Ref<HTMLAudioElement>>;

  private levelMap: MelodyLevels = {
    1: [
      {
        note: 10,
        duration: 500,
        interval: 250,
      },
      {
        note: 5,
        duration: 500,
        interval: 250,
      },
      {
        note: 10,
        duration: 500,
        interval: 250,
      },
      {
        note: 5,
        duration: 500,
        interval: 250,
      },
      {
        note: 10,
        duration: 500,
        interval: 250,
      },
      {
        note: 9,
        duration: 500,
        interval: 250,
      },
      {
        note: 9,
        duration: 750,
        interval: 750,
      },
      {
        note: 9,
        duration: 500,
        interval: 250,
      },
      {
        note: 5,
        duration: 500,
        interval: 250,
      },
      {
        note: 9,
        duration: 500,
        interval: 250,
      },
      {
        note: 5,
        duration: 500,
        interval: 250,
      },
      {
        note: 9,
        duration: 500,
        interval: 250,
      },
      {
        note: 10,
        duration: 500,
        interval: 250,
      },
      {
        note: 10,
        duration: 750,
        interval: 0,
      },
    ],
    2: [
      {
        note: 6,
        duration: 750,
        interval: 0,
      },
      {
        note: 3,
        duration: 750,
        interval: 0,
      },
      {
        note: 6,
        duration: 750,
        interval: 0,
      },
      {
        note: 3,
        duration: 375,
        interval: 0,
      },
      {
        note: 6,
        duration: 375,
        interval: 0,
      },
      {
        note: 3,
        duration: 750,
        interval: 0,
      },
      {
        note: 5,
        duration: 1500,
        interval: 750,
      },
      {
        note: 5,
        duration: 1250,
        interval: 250,
      },
      {
        note: 5,
        duration: 750,
        interval: 375,
      },
      {
        note: 6,
        duration: 375,
        interval: 250,
      },
      {
        note: 6,
        duration: 1125,
        interval: 0,
      },
    ],
    3: [
      {
        note: 1,
        duration: 500,
        interval: 250,
      },
      {
        note: 10,
        duration: 500,
        interval: 250,
      },
      {
        note: 10,
        duration: 500,
        interval: 250,
      },
      {
        note: 8,
        duration: 500,
        interval: 250,
      },
      {
        note: 10,
        duration: 500,
        interval: 250,
      },
      {
        note: 6,
        duration: 500,
        interval: 250,
      },
      {
        note: 1,
        duration: 500,
        interval: 250,
      },
      {
        note: 1,
        duration: 500,
        interval: 0,
      },
    ],
  };

  private readonly initialState: MelodyState = {
    currentLevel: 1,
    maxLevel: 3,
    currentSong: null,
    activeNote: null,
    isListening: false,
    modalWindow: {},
    activeModal: null,
    melodySequense: '',
    userSequense: '',
    songProgress: 0,
    songDuration: 0,
    totalScore: 0,
    tryCost: 0,
    gameComplete: false,
  };

  private readonly modalWindowContentMap: Record<
    MelodyModalName,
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
        'Слушай мелодию, запоминай ноты и постарайся точно повторить их. Каждый уровень мелодии будет становиться сложнее, но твоя память и слух обязательно помогут справиться!',
        'Готов начать музыкальное приключение?',
        'Давай проверим твои музыкальные способности!',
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
    successStep: {
      image: elephHappyImg,
      title: 'Мелодия угадана!🎶',
      textList: [
        'Ура, тебе удалось правильно повторить эту мелодию! ',
        'Перейдём к следующему заданию от Слоника ФаСолькина?',
      ],
      buttonList: [
        {
          text: 'К СЛЕДУЮЩЕЙ МЕЛОДИИ',
          handler: () => {
            this.restart();
          },
        },
      ],
    },
    successFinal: {
      image: elephHappyImg,
      title: 'Поздравляем!🎉',
      textList: [
        'Все мелодии угаданы!',
        'Твои музыкальные способности поразительны!',
      ],
      buttonList: [
        {
          text: 'В меню',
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
    // Динамическое добавление preload
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = img; // Путь к изображению

    // Добавляем тег в head документа
    document.head.appendChild(link);
  }

  constructor(router: Router, musicMap: Record<string, Ref<HTMLAudioElement>>) {
    this.router = router;
    this.musicMap = musicMap;
    this.preloadImage(elephHappyImg);
  }

  initState(): MelodyState {
    if (!this.state) {
      this.state = reactive<MelodyState>(
        JSON.parse(JSON.stringify(this.initialState)),
      );
    }

    return this.state;
  }

  showModal(modalName: MelodyModalName) {
    if (!this.state) {
      throw new Error('State not initialized. Call initState method first.');
    }

    this.state.modalWindow = this.modalWindowContentMap[modalName];
    this.state.activeModal = modalName;
  }

  hideModal() {
    if (!this.state) {
      throw new Error('State not initialized. Call initState method first.');
    }

    this.state.modalWindow = {};
    this.state.activeModal = null;
  }

  private playAudio(name: string) {
    const audioElementRef: Ref<HTMLAudioElement> = this.musicMap[name];

    if (!audioElementRef.value) {
      throw new Error(`Ref '${name}' is empty`);
    }

    const audioElement = audioElementRef.value;

    audioElement.pause();
    audioElement.currentTime = 0;
    audioElement.play();
  }

  countNote(noteNumber: number) {
    if (!this.state) {
      throw new Error('State not initialized. Call initState method first.');
    }

    //this.playAudio(`Note${noteNumber}`);
    this.state.userSequense += `${noteNumber}`;
    this.checkSequense();
  }

  playSong() {
    if (!this.state) {
      throw new Error('State not initialized. Call initState method first.');
    }

    this.state.isListening = true;

    this.playAudio(`Melody${this.state.currentLevel}`);

    const noteList = this.levelMap[this.state.currentLevel];

    this.state.melodySequense = noteList.map(note => note.note).join('');
    this.state.userSequense = '';

    let delayBeforePlay = 0;

    const noteCount = noteList.length;

    noteList.forEach((songNote, index) => {
      const { note, duration, interval } = songNote;

      setTimeout(() => {
        if (!this.state) {
          throw new Error(
            'State not initialized. Call initState method first.',
          );
        }

        this.state.activeNote = note;

        setTimeout(() => {
          if (!this.state) {
            throw new Error(
              'State not initialized. Call initState method first.',
            );
          }

          this.state.activeNote = null;

          if (noteCount === index + 1) {
            this.state.isListening = false;
          }
        }, duration - 50);
      }, delayBeforePlay);

      delayBeforePlay += duration + interval;
    });

    this.state.songDuration = noteList.reduce((totalDuration: number, note) => {
      totalDuration += note.duration;
      totalDuration += note.interval;

      return totalDuration;
    }, 0);

    this.state.songProgress = 0;
    const progressInterval = setInterval(() => {
      if (!this.state) {
        throw new Error('State not initialized. Call initState method first.');
      }

      if (this.state.songProgress > this.state.songDuration) {
        clearInterval(progressInterval);
      }

      this.state.songProgress += 50;
    }, 50);

    // @ts-expect-error TS не видит ym
    ym(99025069, 'reachGoal', 'melody-listen', {
      melody: this.state.currentLevel,
    });
  }

  private restart() {
    if (!this.state) {
      throw new Error('State not initialized. Call initState method first.');
    }

    this.hideModal();
  }

  private checkSequense() {
    if (!this.state) {
      throw new Error('State not initialized. Call initState method first.');
    }

    if (!this.state.gameComplete){
      this.state.totalScore = this.state.totalScore - this.state.tryCost;
      if (this.state.totalScore < 0) {
        this.state.totalScore = 0;
      }

      localStorage.setItem('melodyTotalScore', `${this.state.totalScore}`);
    }

    if (
      this.state.melodySequense.length > 0 &&
      this.state.userSequense.includes(this.state.melodySequense)
    ) {
      // @ts-expect-error TS не видит ym
      ym(99025069, 'reachGoal', 'melody-succeed', {
        melody: this.state.currentLevel,
      });

      this.state.currentLevel += 1;
      localStorage.setItem('melodyCurrentLevel', `${this.state.currentLevel}`);

      const isFinalGame = this.state.currentLevel > 3;

      this.showModal(
        isFinalGame
          ? MelodyModalName.SUCCESS_FINAL
          : MelodyModalName.SUCCESS_STEP,
      );

      if (isFinalGame) {
        this.state.gameComplete = true;
        localStorage.setItem('melodyGameComplete', '1');
      }
    }
  }
}

export default MelodyGameService;

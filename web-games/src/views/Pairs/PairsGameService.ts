import { reactive, type Ref } from 'vue';
import type { Router } from 'vue-router';

import ButtonElementVariant from '@/model/ButtonElement/ButtonElementVariant';
import PairsModalName from '@/model/Pairs/PairsModalName';

import type { ModalWindowProps } from '@/model/ModalWindow/ModalWindowProps';
import type { PairsState } from '@/model/Pairs/PairsState';

import elephHappyImg from '@/assets/images/pairs/eleph-happy.png';
import cardBackImg from '@/assets/images/pairs/card-back-active.svg';
import type { PairsCardModel } from '@/model/Pairs/PairsCardModel';

class PairsGameService {
  private state?: PairsState;

  private router: Router;

  private musicMap: Record<string, Ref<HTMLAudioElement>>;

  private readonly cardPerLevelMap: Record<number, number> = {
    1: 4,
    2: 6,
    3: 9,
  };

  private readonly initialState: PairsState = {
    currentLevel: 1,
    maxLevel: 3,
    cardList: [],
    revealCardIdList: [],
    selectedCardIdList: [],
    lockCards: false,
    modalWindow: {},
    activeModal: null,
    totalScore: 0,
    tryCost: 0,
    gameComplete: false,
  };

  private readonly modalWindowContentMap: Record<
    PairsModalName,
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
        'В этой игре тебе нужно найти все одинаковые изображения.',
        'Запоминай, что скрывается за каждой карточкой, и постарайся собрать все пары как можно быстрее!',
        'Сможешь ли ты стать чемпионом по поиску пар? Давай узнаем!',
        'Удачи и приятной игры!',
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
      title: 'Отличная работа! 🎉',
      textList: [
        '%LVL_NUMBER% уровень пройден, все пары найдены! ',
        'Впереди новый вызов, и он будет чуть сложнее, но ты точно справишься.',
      ],
      buttonList: [
        {
          text: 'К СЛЕДУЮЩЕМУ УРОВНЮ!',
          handler: () => {
            this.restart();
          },
        },
      ],
    },
    successFinal: {
      image: elephHappyImg,
      title: 'Отличная работа! 🎉',
      textList: [
        'Все уровни пройдены, все пары найдены!',
        'Прекрасная работа, память и внимательность на высоте!',
        'Наслаждайся победой и попробуй другие игры!',
      ],
      buttonList: [
        {
          text: 'ИГРАТЬ ЗАНОВО',
          handler: () => {
            this.restart();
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

  constructor(router: Router, musicMap: Record<string, Ref<HTMLAudioElement>>) {
    this.router = router;
    this.musicMap = musicMap;
    this.preloadImage(elephHappyImg);
    this.preloadImage(cardBackImg);
  }

  initState(): PairsState {
    if (!this.state) {
      this.state = reactive<PairsState>(
        JSON.parse(JSON.stringify(this.initialState)),
      );
    }

    return this.state;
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

  showModal(modalName: PairsModalName) {
    if (!this.state) {
      throw new Error('State not initialized. Call initState method first.');
    }

    this.state.modalWindow = this.deepClone<ModalWindowProps>(
      this.modalWindowContentMap[modalName],
    );

    if (modalName === PairsModalName.SUCCESS_STEP) {
      const indexWordNumber = this.state.modalWindow.textList?.findIndex(text =>
        text.includes('%LVL_NUMBER%'),
      );

      if (
        typeof indexWordNumber === 'number' &&
        indexWordNumber > -1 &&
        this.state.modalWindow.textList?.[indexWordNumber]
      ) {
        this.state.modalWindow.textList[indexWordNumber] =
          this.state.modalWindow.textList[indexWordNumber].replace(
            '%LVL_NUMBER%',
            this.state.currentLevel === 1 ? 'Первый' : 'Второй',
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

  flipAndCheckCard(card: PairsCardModel) {
    if (!this.state) {
      throw new Error('State not initialized. Call initState method first.');
    }

    this.playAudio('turn');

    this.state.selectedCardIdList.push(card.id);

    if (this.state.selectedCardIdList.length === 2) {
      this.state.lockCards = true;

      this.matchSelectedCards();

      this.checkWin();

      setTimeout(() => {
        if (!this.state) {
          throw new Error(
            'State not initialized. Call initState method first.',
          );
        }

        this.state.selectedCardIdList = [];
        this.state.lockCards = false;
      }, 1000);
    }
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

  private shuffleArray<T>(array: Array<T>): Array<T> {
    return array
      .map(value => ({ value, sort: Math.random() }))
      .sort((a, b) => a.sort - b.sort)
      .map(({ value }) => value);
  }

  private matchSelectedCards() {
    if (!this.state) {
      throw new Error('State not initialized. Call initState method first.');
    }

    if (!this.state.gameComplete){
      this.state.totalScore = this.state.totalScore - this.state.tryCost;
      if (this.state.totalScore < 0) {
        this.state.totalScore = 0;
      }

      localStorage.setItem('pairsTotalScore', `${this.state.totalScore}`);
    }

    const card1 = this.state.cardList.find(
      card => card.id === this.state?.selectedCardIdList[0],
    );
    const card2 = this.state.cardList.find(
      card => card.id === this.state?.selectedCardIdList[1],
    );

    if (card1 && card2 && card1.value === card2.value) {
      this.state.revealCardIdList.push(...this.state.selectedCardIdList);
    }
  }

  private checkWin() {
    if (!this.state) {
      throw new Error('State not initialized. Call initState method first.');
    }

    if (this.state.cardList.length === this.state.revealCardIdList.length) {
      this.playAudio('win');

      if ([1, 2].includes(this.state.currentLevel)) {
        this.showModal(PairsModalName.SUCCESS_STEP);
      } else {
        this.state.gameComplete = true;
        localStorage.setItem('pairsTotalScore', `${this.state.totalScore}`);
        localStorage.setItem('pairsGameComplete', '1');
        this.showModal(PairsModalName.SUCCESS_FINAL);
      }

      // @ts-expect-error TS не видит ym
      ym(99025069, 'reachGoal', 'pairs-win', {
        level: this.state.currentLevel,
      });

      this.state.currentLevel += 1;
      localStorage.setItem('pairsCurrentLevel', `${this.state.currentLevel}`);
    }
  }

  restart() {
    if (!this.state) {
      throw new Error('State not initialized. Call initState method first.');
    }

    this.state.revealCardIdList = [];

    const cardCount: number =
      this.cardPerLevelMap[this.state.currentLevel] ?? 9;

    const cardValueList: Array<number> = [...Array(cardCount * 2)].map(
      (item, index) => (index < cardCount ? index + 1 : index + 1 - cardCount),
    );

    this.state.cardList = this.shuffleArray(cardValueList).map(
      (value, index) => ({
        id: index,
        value,
      }),
    );

    this.hideModal();

    // @ts-expect-error TS не видит ym
    ym(99025069, 'reachGoal', 'pairs-start', {
      level: this.state.currentLevel,
    });
  }
}

export default PairsGameService;

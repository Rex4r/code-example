import { reactive } from 'vue';
import type { Router } from 'vue-router';

import ButtonElementVariant from '@/model/ButtonElement/ButtonElementVariant';
import LatterBoxVariant from '@/model/Wordle/LatterBox/LatterBoxVariant';
import WordleModalName from '@/model/Wordle/WordleModalName';

import type { ModalWindowProps } from '@/model/ModalWindow/ModalWindowProps';
import type { WordleState } from '@/model/Wordle/WordleState';

import elephHappyImg from '@/assets/images/wordle/eleph-happy.png';
import elephSadImg from '@/assets/images/wordle/eleph-sad.png';

class WordleGameService {
  private state?: WordleState;

  private router?: Router;

  private readonly words = [
    'время',
    'жизнь',
    'слово',
    'место',
    'конец',
    'часть',
    'город',
    'земля',
    'право',
    'дверь',
    'образ',
    'закон',
    'голос',
    'книга',
    'число',
    'народ',
    'форма',
    'связь',
    'улица',
    'вечер',
    'мысль',
    'месяц',
    'школа',
    'театр',
    'рубль',
    'смысл',
    'орган',
    'рынок',
    'семья',
    'центр',
    'ответ',
    'автор',
    'стена',
    'совет',
    'глава',
    'наука',
    'плечо',
    'точка',
    'палец',
    'номер',
    'метод',
    'фильм',
    'гость',
    'район',
    'класс',
    'спина',
    'сцена',
    'берег',
  ];

  private readonly initialState: WordleState = {
    secretWord: '',
    attempts: [
      {
        word: '',
        isChecked: false,
      },
      {
        word: '',
        isChecked: false,
      },
      {
        word: '',
        isChecked: false,
      },
      {
        word: '',
        isChecked: false,
      },
      {
        word: '',
        isChecked: false,
      },
      {
        word: '',
        isChecked: false,
      },
    ],
    knownLatters: [],
    currentAttempt: 0,
    latterInWord: 5,
    isSubmitAvalable: false,
    modalWindow: {},
    activeModal: null,
    totalScore: 0,
    tryCost: 0,
    gameComplete: false,
  };

  modalWindowContentMap: Record<WordleModalName, ModalWindowProps> = {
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
        'Каждый раз, когда ты вводишь слово, ты получаешь подсказки:',
        'Собери все подсказки, используй свою логику и доберись до правильных ответов!',
        'Удачи и приятной игры!',
        '%SUCCESS% Зеленый — буква на своём месте!',
        '%MISSPOSITION% Сиреневый — буква есть в слове, но не на своём месте!',
        '%ERROR% Серый — буква отсутствует в слове.',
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
    wrongWord: {
      image: elephSadImg,
      title: 'Такое слово я не знаю',
      textList: ['Возможно ты ошибся в написании?'],
      buttonList: [
        {
          text: 'Продолжить',
          handler: () => {
            this.hideModal();
          },
        },
      ],
    },
    fail: {
      image: elephSadImg,
      title: 'Хорошая попытка!',
      textList: [
        'Эх, пока не получилось!',
        'Айкью загадал слово %SECRET_WORD%',
        'Давай попробуем еще раз?',
      ],
      buttonList: [
        {
          text: 'Начать заново',
          handler: () => {
            this.restart();
          },
        },
      ],
    },
    successStep: {
      image: elephHappyImg,
      title: 'Поздравляем, ты угадал слово!',
      textList: [
        'Отличная работа!',
        'Твоя интуиция и логика помогли найти правильный ответ. Это было %WORD_NUMBER% из трёх загаданных слов.',
        'Продолжай играть и улучшай свои навыки!',
      ],
      buttonList: [
        {
          text: 'Играть ещё',
          handler: () => {
            this.restart();
          },
        },
      ],
    },
    successFinal: {
      image: elephHappyImg,
      title: 'Поздравляем, ты угадал все слова!',
      textList: [
        'Отличная работа!',
        'Твоя интуиция и логика помогли найти правильный ответ. Это было последнее из трех загаданных слов.',
        'Продолжай играть и улучшай свои навыки!',
      ],
      buttonList: [
        {
          text: 'Играть ещё',
          handler: () => {
            this.restart();
          },
        },
        {
          text: 'В меню',
          variant: ButtonElementVariant.OUTLINE,
          handler: () => {
            if (this.router) {
              this.router.push({ name: 'menu' });
            }
          },
        },
      ],
    },
    successOverkill: {
      image: elephHappyImg,
      title: 'Поздравляем, ты угадал слово!',
      textList: [
        'Отличная работа!',
        'Твоя интуиция и логика помогли найти правильный ответ.',
        'Продолжай играть и улучшай свои навыки!',
      ],
      buttonList: [
        {
          text: 'Играть ещё',
          handler: () => {
            this.restart();
          },
        },
        {
          text: 'В меню',
          variant: ButtonElementVariant.OUTLINE,
          handler: () => {
            if (this.router) {
              this.router.push({ name: 'menu' });
            }
          },
        },
      ],
    },
    noWords: {
      image: elephHappyImg,
      title: 'Ого, похоже у нас закончились слова для тебя!',
      textList: ['Отличная работа!', 'Самое время попробовать остальные игры!'],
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

  constructor(router: Router) {
    this.router = router;
    this.preloadImage(elephSadImg);
    this.preloadImage(elephHappyImg);
  }

  initState(): WordleState {
    if (!this.state) {
      this.state = reactive<WordleState>(
        JSON.parse(JSON.stringify(this.initialState)),
      );
    }

    return this.state;
  }

  getRandomWord(): string {
    const knownWords = this.getKnownWords();
    const unknownWords = this.words.filter(
      word =>
        !(knownWords.success.includes(word) || knownWords.fail.includes(word)),
    );

    if (unknownWords.length === 0) {
      setTimeout(() => this.showModal(WordleModalName.NO_WORDS), 10);
      // @ts-expect-error TS не видит ym
      ym(99025069, 'reachGoal', 'wordle-no_words');
    }

    return unknownWords[Math.floor(Math.random() * unknownWords.length)];
  }

  getLatterVariant(
    attempt: {
      word: string;
      isChecked: boolean;
    },
    latterIndex: number,
  ) {
    if (!this.state) {
      throw new Error('State not initialized. Call initState method first.');
    }

    const { isChecked, word } = attempt;

    let latterVariant: LatterBoxVariant;

    if (isChecked) {
      const userLatter: string = word[latterIndex].toLowerCase();
      const secretLatter = this.state.secretWord[latterIndex].toLowerCase();

      if (userLatter === secretLatter) {
        latterVariant = LatterBoxVariant.CORRECT;
      } else if (this.state.secretWord.includes(userLatter)) {
        latterVariant = LatterBoxVariant.MISS_POSITION;
      } else {
        latterVariant = LatterBoxVariant.ERROR;
      }

      const knownLattersIndex = this.state.knownLatters.findIndex(
        knownLatter => knownLatter.latter === userLatter,
      );
      if (knownLattersIndex === -1) {
        this.state.knownLatters.push({
          latter: userLatter,
          variant: latterVariant,
        });
      } else if (
        this.state.knownLatters[knownLattersIndex].variant !==
        LatterBoxVariant.CORRECT
      ) {
        this.state.knownLatters[knownLattersIndex].variant = latterVariant;
      }

      const userLetterPositionInAttemptWord = this.findAllOccurrences(
        word,
        userLatter,
      );
      const userLetterPositionInSecretWord = this.findAllOccurrences(
        this.state.secretWord,
        userLatter,
      );

      if (
        userLetterPositionInAttemptWord.length > 1 &&
        userLetterPositionInSecretWord.length <
          userLetterPositionInAttemptWord.length
      ) {
        const correctPositionList = userLetterPositionInAttemptWord.filter(
          latter => userLetterPositionInSecretWord.includes(latter),
        );
        const missmatchPositionList = userLetterPositionInAttemptWord.filter(
          latter => !userLetterPositionInSecretWord.includes(latter),
        );
        const allCorrectPositionFound =
          correctPositionList.length === userLetterPositionInSecretWord.length;

        if (
          correctPositionList.length > 0 &&
          allCorrectPositionFound &&
          missmatchPositionList.includes(latterIndex)
        ) {
          latterVariant = LatterBoxVariant.ERROR;
        }
      }
    } else {
      latterVariant = LatterBoxVariant.EMPTY;
    }

    return latterVariant;
  }

  isActiveLatter(attemptIndex: number, latterIndex: number) {
    if (!this.state) {
      throw new Error('State not initialized. Call initState method first.');
    }

    const attempt = this.state.attempts[attemptIndex];
    const { word } = attempt;

    if (this.state.currentAttempt !== attemptIndex) {
      return false;
    }

    return (
      word.length === latterIndex || (word.length === 5 && latterIndex === 4)
    );
  }

  private findAllOccurrences(string: string, subString: string) {
    const positions: Array<number> = [];
    let startIndex = 0;

    while ((startIndex = string.indexOf(subString, startIndex)) > -1) {
      positions.push(startIndex);
      startIndex += subString.length;
    }

    return positions;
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

  showModal(modalName: WordleModalName) {
    if (!this.state) {
      throw new Error('State not initialized. Call initState method first.');
    }

    this.state.modalWindow = this.deepClone<ModalWindowProps>(
      this.modalWindowContentMap[modalName],
    );

    if (modalName === WordleModalName.FAIL) {
      const indexSecretWord = this.state.modalWindow.textList?.findIndex(text =>
        text.includes('%SECRET_WORD%'),
      );

      if (
        typeof indexSecretWord === 'number' &&
        indexSecretWord > -1 &&
        this.state.modalWindow.textList?.[indexSecretWord]
      ) {
        this.state.modalWindow.textList[indexSecretWord] =
          this.state.modalWindow.textList[indexSecretWord].replace(
            '%SECRET_WORD%',
            this.state.secretWord.toUpperCase(),
          );
      }
    }

    if (modalName === WordleModalName.SUCCESS_STEP) {
      const indexWordNumber = this.state.modalWindow.textList?.findIndex(text =>
        text.includes('%WORD_NUMBER%'),
      );

      if (
        typeof indexWordNumber === 'number' &&
        indexWordNumber > -1 &&
        this.state.modalWindow.textList?.[indexWordNumber]
      ) {
        const knownWords = this.getKnownWords();

        this.state.modalWindow.textList[indexWordNumber] =
          this.state.modalWindow.textList[indexWordNumber].replace(
            '%WORD_NUMBER%',
            knownWords.success.length === 1 ? 'первое' : 'второе',
          );
      }
    }

    if (modalName === WordleModalName.INFO) {
      const indexSuccess = this.state.modalWindow.textList?.findIndex(text =>
        text.includes('%SUCCESS%'),
      );
      const indexMissPosition = this.state.modalWindow.textList?.findIndex(
        text => text.includes('%MISSPOSITION%'),
      );
      const indexError = this.state.modalWindow.textList?.findIndex(text =>
        text.includes('%ERROR%'),
      );

      if (
        typeof indexSuccess === 'number' &&
        indexSuccess > -1 &&
        this.state.modalWindow.textList?.[indexSuccess]
      ) {
        this.state.modalWindow.textList[indexSuccess] =
          this.state.modalWindow.textList[indexSuccess].replace(
            '%SUCCESS%',
            '<div class="color-indicator color-indicator__color_success"></div>',
          );
      }

      if (
        typeof indexMissPosition === 'number' &&
        indexMissPosition > -1 &&
        this.state.modalWindow.textList?.[indexMissPosition]
      ) {
        this.state.modalWindow.textList[indexMissPosition] =
          this.state.modalWindow.textList[indexMissPosition].replace(
            '%MISSPOSITION%',
            '<div class="color-indicator color-indicator__color_missposition"></div>',
          );
      }

      if (
        typeof indexError === 'number' &&
        indexError > -1 &&
        this.state.modalWindow.textList?.[indexError]
      ) {
        this.state.modalWindow.textList[indexError] =
          this.state.modalWindow.textList[indexError].replace(
            '%ERROR%',
            '<div class="color-indicator color-indicator__color_error"></div>',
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

  private restart() {
    if (!this.state) {
      throw new Error('State not initialized. Call initState method first.');
    }

    const initialState = JSON.parse(JSON.stringify(this.initialState));

    this.state.secretWord = this.getRandomWord();
    this.state.attempts = initialState.attempts;
    this.state.knownLatters = initialState.knownLatters;
    this.state.currentAttempt = initialState.currentAttempt;
    this.state.isSubmitAvalable = initialState.isSubmitAvalable;

    if (this.state.secretWord) {
      // @ts-expect-error TS не видит ym
      ym(99025069, 'reachGoal', 'wordle-start', {
        word: this.state.secretWord,
        word_num: this.getKnownWords().success.length + 1,
      });
    }

    this.hideModal();
  }

  getKnownWords(): {
    success: Array<string>;
    fail: Array<string>;
  } {
    const knownWordsDefault: {
      success: Array<string>;
      fail: Array<string>;
    } = {
      success: [],
      fail: [],
    };
    const knownWordsString = localStorage.getItem('knownWords');

    return knownWordsString && knownWordsString.length > 0
      ? JSON.parse(knownWordsString)
      : knownWordsDefault;
  }

  setKnownWords(word: string, isSuccess: boolean): void {
    const knownWords = this.getKnownWords();

    knownWords[isSuccess ? 'success' : 'fail'].push(word);

    localStorage.setItem('knownWords', JSON.stringify(knownWords));
  }
}

export default WordleGameService;

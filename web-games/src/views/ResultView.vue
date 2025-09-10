<script setup lang="ts">
import { useRouter } from 'vue-router';

import TopBar from '@/components/TopBar.vue';
import TextElementVariant from '@/model/TextElement/TextElementVariant';

import TextElement from '../components/TextElement.vue';
import ButtonElement from '../components/ButtonElement.vue';
import wordleImg from '@/assets/images/result/games/wordle.png';
import melodyImg from '@/assets/images/result/games/melody.png';
import runnerImg from '@/assets/images/result/games/runner.png';
import pairsImg from '@/assets/images/result/games/pairs.png';
import { computed, reactive } from 'vue';

const router = useRouter();

const state = reactive<{
  type: 'prepare' | 'wordle' | 'melody' | 'runner' | 'pairs';
  score: Record<'wordle' | 'melody' | 'runner' | 'pairs', number | null>;
  savedScore: Record<'wordle' | 'melody' | 'runner' | 'pairs', number | null>;
}>({
  type: 'prepare',
  score: {
    wordle: null,
    pairs: null,
    melody: null,
    runner: null,
  },
  savedScore: {
    wordle: null,
    pairs: null,
    melody: null,
    runner: null,
  },
});

const CONTENT_MAP = {
  prepare: {
    title: 'Твои способности',
    subtitle:
      'Пройди все игры что бы узнать какой навык у тебя развит больше остальных',
    text: '',
  },
  wordle: {
    title: 'Острый ум и смекалка!',
    subtitle:
      'Ты уверенно находишь решения и разгадываешь даже самые сложные задачки, тебя не провести! ',
    text: 'Сохраняй свою любознательность и расширяй кругозор, читая книги и узнавая новые интересные факты!',
  },
  pairs: {
    title: 'Внимательность – твоё второе имя!',
    subtitle:
      'Мелкие детали могут ускользнуть от кого угодно, но не от тебя, а твоей невероятной памяти остаётся только позавидовать! ',
    text: 'Продолжай развивать остроту восприятия – например, играя в настольные игры с семьёй на новогодних праздниках!',
  },
  melody: {
    title: 'Музыкальный гений!',
    subtitle:
      'Запомнить и воспроизвести мелодию для тебя не проблема. Наверняка ты здорово поёшь или играешь на каком-нибудь музыкальном инструменте, а если нет, самое время попробовать!',
    text: 'В качестве идеи предлагаем разучить песню, которую ты вместе с семьёй исполнишь в новогоднюю ночь.',
  },
  runner: {
    title: 'Мастер ловкости!',
    subtitle:
      'Да-да, это про тебя! Тебе удалось с лёгкостью обойти все препятствия и справиться с вызовами. Тренируйся дальше, тебя наверняка ждут ещё более впечатляющие результаты!',
    text: 'Кстати, зимой здорово развивать ловкость на катке или играя в снежки с друзьями. Попробуешь? ;)',
  },
};

const games = computed(() => [
  {
    img: pairsImg,
    title: 'Память',
    score: state.score.pairs,
    star: state.type === 'pairs',
    type: 'pairs',
  },
  {
    img: runnerImg,
    title: 'Ловкость',
    score: state.score.runner,
    star: state.type === 'runner',
    type: 'runner',
  },
  {
    img: melodyImg,
    title: 'Внимательность',
    score: state.score.melody,
    star: state.type === 'melody',
    type: 'melody',
  },
  {
    img: wordleImg,
    title: 'Логика',
    score: state.score.wordle,
    star: state.type === 'wordle',
    type: 'wordle',
  },
]);

let allGameComplete = true;
const maxScore: {
  game: 'wordle' | 'melody' | 'runner' | 'pairs';
  score: number;
} = {
  game: 'wordle',
  score: 0,
};

Object.keys(state.score).forEach(key => {
  const gameComplete = localStorage.getItem(`${key}GameComplete`) === '1';

  allGameComplete = allGameComplete && gameComplete;

  if (gameComplete) {
    const savedScoreString = localStorage.getItem(`${key}TotalScore`);

    if (savedScoreString) {
      const savedScore = parseInt(savedScoreString, 10);
      const totalScoreTmp = 67 + Math.round(savedScore / 3);
      const totalScore = totalScoreTmp > 100 ? 100 : totalScoreTmp;

      state.savedScore[key as 'wordle' | 'melody' | 'runner' | 'pairs'] =
        savedScore;
      state.score[key as 'wordle' | 'melody' | 'runner' | 'pairs'] = totalScore;

      if (totalScore > maxScore.score) {
        maxScore.game = key as 'wordle' | 'melody' | 'runner' | 'pairs';
        maxScore.score = totalScore;
      }
    }
  }
});

if (allGameComplete) {
  state.type = maxScore.game;
}

const metricSkillMap = {
  prepare: 'Неизвестно',
  wordle: 'Логика',
  melody: 'Внимательность',
  runner: 'Ловкость',
  pairs: 'Память',
};

// @ts-expect-error TS не видит ym
ym(99025069, 'reachGoal', 'show_result', {
  best_result: metricSkillMap[state.type],
  display_wordle: state.score.wordle !== null ? state.score.wordle : -1,
  fact_wordle: state.savedScore.wordle !== null ? state.savedScore.wordle : -1,
  display_melody: state.score.melody !== null ? state.score.melody : -1,
  fact_melody: state.savedScore.melody !== null ? state.savedScore.melody : -1,
  display_runner: state.score.runner !== null ? state.score.runner : -1,
  fact_runner: state.savedScore.runner !== null ? state.savedScore.runner : -1,
  display_pairs: state.score.pairs !== null ? state.score.pairs : -1,
  fact_pairs: state.savedScore.pairs !== null ? state.savedScore.pairs : -1,
});

function handleMenuButtonClick() {
  router.push({ name: 'menu' });
}

function handleBackClick() {
  router.push({ name: 'menu' });
}
</script>

<template>
  <main class="result-page page">
    <TopBar
      title="Результаты"
      :show-info-icon="false"
      @back-click="handleBackClick"
    />

    <div class="result-page__content">
      <div :class="`result-page__img result-page__img_${state.type}`" />

      <div class="result-page__info">
        <TextElement
          :text="CONTENT_MAP[state.type].title"
          :variant="TextElementVariant.HEADLINE_2"
        />

        <div class="result-page__text">
          <TextElement
            :text="CONTENT_MAP[state.type].subtitle"
            :variant="TextElementVariant.SUBTITLE_2"
          />
          <TextElement
            v-if="CONTENT_MAP[state.type].text"
            :text="CONTENT_MAP[state.type].text"
            :variant="TextElementVariant.BODY_2"
          />
        </div>

        <div class="result-page__games">
          <div v-for="game in games" :key="game.type" class="result-page__game">
            <img :src="game.img" />

            <TextElement
              :text="game.title"
              :variant="TextElementVariant.SUBTITLE_1"
            />

            <div v-if="game.score" class="result-page__score">
              <TextElement
                :text="game.score.toString()"
                :variant="TextElementVariant.HEADLINE_2"
              />

              <img
                v-if="game.star"
                alt="star"
                src="@/assets/images/result/star.svg"
              />
            </div>
          </div>
        </div>
      </div>

      <ButtonElement
        class="result-page__button"
        :text="state.type === 'prepare' ? 'Понятно' : 'Играть снова'"
        @click="handleMenuButtonClick"
      />
    </div>
    <audio ref="musicBgRef" autoplay loop>
      <source src="@assets/sounds/menu-bg.mp3" type="audio/mpeg" />
    </audio>
  </main>
</template>

<style lang="scss" scoped>
.result-page {
  display: flex;
  flex-direction: column;
  background: url('@/assets/images/result/bg.png') top;
  background-size: cover;

  &__content {
    display: flex;
    flex-direction: column;
    height: 100%;
    gap: 24px;
    padding: 0 24px 24px;
  }

  &__img {
    width: calc(100% + 48px);
    height: 202px;
    background-position: center;
    background-repeat: no-repeat;
    margin: 0 -24px;

    &_prepare {
      background-image: url('@/assets/images/result/rocket.png');
    }

    &_wordle {
      background-image: url('@/assets/images/result/eleph-happy-wordle.png');
    }

    &_melody {
      background-image: url('@/assets/images/result/eleph-happy-melody.png');
    }

    &_runner {
      background-image: url('@/assets/images/result/eleph-happy-runner.png');
    }

    &_pairs {
      background-image: url('@/assets/images/result/eleph-happy-pairs.png');
    }
  }

  &__info {
    display: flex;
    flex-direction: column;
    gap: 32px;
  }

  &__text {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__games {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  &__game {
    display: grid;
    grid-template-columns: 48px auto max-content;
    width: 100%;
    align-items: center;
    column-gap: 12px;
  }

  &__score {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  &__button {
    margin-top: auto;
  }
}
</style>

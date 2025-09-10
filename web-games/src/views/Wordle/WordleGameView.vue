<script setup lang="ts">
import { onMounted, ref } from 'vue';

import { doesWordExists } from '@/assets/wordle/dictianary';

import WordleGameService from './WordleGameService';

import OnscreenKeyboard from '@/components/Wordle/OnscreenKeyboard.vue';
import LatterBox from '@/components/Wordle/LatterBox.vue';
import TopBar from '@/components/TopBar.vue';
import ModalWindow from '@/components/ModalWindow.vue';
import WordleModalName from '@/model/Wordle/WordleModalName';
import { useRouter } from 'vue-router';
import getGameConfig from '@/assets/config/gameScoreConfig';

const router = useRouter();

const pageService = new WordleGameService(router);

const state = pageService.initState();

const musicFailRef = ref();
const musicSucceedRef = ref();
const musicTryRef = ref();

const gameConfig = getGameConfig('wordle');
const savedTotalScore = localStorage.getItem('wordleTotalScore');

state.totalScore = savedTotalScore ? parseInt(savedTotalScore, 10) : gameConfig.startScore;
state.tryCost = gameConfig.tryCost;
state.gameComplete = localStorage.getItem('wordleGameComplete') === '1';

function handleModalClose() {
  pageService.hideModal();
}

function handleInfoClick() {
  pageService.showModal(WordleModalName.INFO);
}

function handleBackClick() {
  pageService.showModal(WordleModalName.BACK);
}

function handleKeyClick(key: string) {
  const attempt = state.attempts[state.currentAttempt];
  const { word } = attempt;

  if (key === 'enter') {
    if (!state.secretWord) {
      pageService.showModal(WordleModalName.NO_WORDS);

      return;
    }

    const isFullWord = word.length === state.latterInWord;

    if (isFullWord && state.isSubmitAvalable) {
      if (doesWordExists(word)) {
        attempt.isChecked = true;

        const isSuccess = word === state.secretWord;

        if (!state.gameComplete){
          state.totalScore = state.totalScore - state.tryCost;
          if (state.totalScore < 0) {
            state.totalScore = 0;
          }

          localStorage.setItem('wordleTotalScore', `${state.totalScore}`);
        }

        if (isSuccess || state.currentAttempt === 5) {
          pageService.setKnownWords(state.secretWord, isSuccess);

          if (isSuccess) {
            const knownWords = pageService.getKnownWords();

            if (knownWords.success.length < 3) {
              pageService.showModal(WordleModalName.SUCCESS_STEP);
            } else if (knownWords.success.length === 3) {
              state.gameComplete = true;
              localStorage.setItem('wordleGameComplete', '1');
              pageService.showModal(WordleModalName.SUCCESS_FINAL);
            } else {
              pageService.showModal(WordleModalName.SUCCESS_OVERKILL);
            }

            musicSucceedRef.value.play();

            // @ts-expect-error TS не видит ym
            ym(99025069, 'reachGoal', 'wordle-win', {
              word: state.secretWord,
              word_num: knownWords.success.length,
            });
          } else {
            pageService.showModal(WordleModalName.FAIL);
            musicFailRef.value.play();

            // @ts-expect-error TS не видит ym
            ym(99025069, 'reachGoal', 'wordle-fail', {
              word: state.secretWord,
              word_num: pageService.getKnownWords().success.length,
            });
          }
        } else {
          state.currentAttempt += 1;
          musicTryRef.value.play();
        }
      } else {
        pageService.showModal(WordleModalName.WRONG_WORD);
      }
    }

    state.isSubmitAvalable = false;
    return;
  }

  if (key === 'delete') {
    state.attempts[state.currentAttempt].word = word.slice(0, -1);
    state.isSubmitAvalable = false;
    return;
  }

  if (word.length < state.latterInWord) {
    state.attempts[state.currentAttempt].word += key;
  } else {
    state.attempts[state.currentAttempt].word = word.slice(0, -1) + key;
  }

  state.isSubmitAvalable =
    state.attempts[state.currentAttempt].word.length === state.latterInWord;
}

onMounted(() => {
  state.secretWord = pageService.getRandomWord();

  if (state.secretWord) {
    // @ts-expect-error TS не видит ym
    ym(99025069, 'reachGoal', 'wordle-start', {
      word: state.secretWord,
      word_num: pageService.getKnownWords().success.length + 1,
    });
  }
});
</script>

<template>
  <div class="wordle-game page">
    <TopBar
      title="Слоник Айкью"
      @info-click="handleInfoClick"
      @back-click="handleBackClick"
    />

    <div class="wordle-game__field">
      <div class="wordle-game__word-list">
        <div
          v-for="(attempt, attemptIndex) in state.attempts"
          :key="`attempt-${attemptIndex}`"
          class="wordle-game__word-item"
        >
          <LatterBox
            v-for="latterIndex in state.latterInWord"
            :key="`latter-${latterIndex}`"
            :latter="attempt.word[latterIndex - 1]"
            :variant="pageService.getLatterVariant(attempt, latterIndex - 1)"
            :is-active="
              pageService.isActiveLatter(attemptIndex, latterIndex - 1)
            "
          />
        </div>
      </div>

      <OnscreenKeyboard
        :known-latters="state.knownLatters"
        :is-submit-avalable="state.isSubmitAvalable"
        @key-click="handleKeyClick"
      />
    </div>
  </div>

  <ModalWindow
    v-if="state.activeModal !== null"
    :image="state.modalWindow.image"
    :title="state.modalWindow.title"
    :text-list="state.modalWindow.textList"
    :button-list="state.modalWindow.buttonList"
    @close="handleModalClose"
  >
  </ModalWindow>

  <div class="wordle-game__audio">
    <audio ref="musicFailRef">
      <source src="@assets/sounds/wordly-fail.mp3" type="audio/mpeg" />
    </audio>
    <audio ref="musicSucceedRef">
      <source src="@assets/sounds/wordly-succeed.mp3" type="audio/mpeg" />
    </audio>
    <audio ref="musicTryRef">
      <source src="@assets/sounds/wordly-try.mp3" type="audio/mpeg" />
    </audio>
    <audio ref="musicBgRef" controls autoplay loop>
      <source src="@assets/sounds/wordle-bg.mp3" type="audio/mpeg" />
    </audio>
  </div>
</template>

<style lang="scss" scoped>
.wordle-game {
  display: flex;
  flex-direction: column;
  background: url('@/assets/images/wordle/bg-game.png') top;
  background-size: cover;

  &__field {
    display: flex;
    flex-direction: column;
    justify-content: space-evenly;
    flex: 1 1 auto;
  }

  &__word-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
    align-items: center;
  }

  &__word-item {
    display: flex;
    gap: 8px;
  }

  &__audio {
    display: none;
  }

  @media screen and (min-width: 600px) {
    &__field {
      margin: 40px 0 16px;
      gap: 20px;
    }
  }
}
</style>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';

import getGameConfig from '@/assets/config/gameScoreConfig';

import TopBar from '@/components/TopBar.vue';
import ModalWindow from '@/components/ModalWindow.vue';
import TextElement from '@/components/TextElement.vue';

import RunnerModalName from '@/model/Runner/RunnerModalName';

import RunnerGameService from './RunnerGameService';
import TextElementVariant from '@/model/TextElement/TextElementVariant';

const router = useRouter();

const musicBgRef = ref();

const canvasRef = ref();
const buttonUpRef = ref();
const buttonDownRef = ref();

const pageService = new RunnerGameService(router, buttonUpRef, buttonDownRef);

const state = pageService.initState();

const gameConfig = getGameConfig('runner');

state.mode =
  (localStorage.getItem('runnerMode') as 'levels' | 'infinite') ?? 'levels';

const savedTotalScore = localStorage.getItem('runnerTotalScore');
state.totalScore = savedTotalScore
  ? parseInt(savedTotalScore, 10)
  : gameConfig.startScore;
state.tryCost = gameConfig.tryCost;
state.gameComplete = localStorage.getItem('runnerGameComplete') === '1';

const score = computed(() =>
  new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 }).format(
    state.score,
  ),
);

onMounted(() => {
  pageService.initCanvas(canvasRef.value);

  pageService.setScreen();

  window.addEventListener('resize', () =>
    setTimeout(pageService.setScreen, 500),
  );

  requestAnimationFrame(pageService.gameLoop);

  window.addEventListener('keyup', pageService.restart);
  buttonUpRef.value.addEventListener('touchstart', pageService.restart);
  buttonDownRef.value.addEventListener('touchstart', pageService.restart);
  buttonUpRef.value.addEventListener('click', pageService.restart);
  buttonDownRef.value.addEventListener('click', pageService.restart);
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', () =>
    setTimeout(pageService.setScreen, 500),
  );

  window.removeEventListener('keyup', pageService.restart);
  buttonUpRef.value.removeEventListener('touchstart', pageService.restart);
  buttonDownRef.value.removeEventListener('touchstart', pageService.restart);
  buttonUpRef.value.removeEventListener('click', pageService.restart);
  buttonDownRef.value.removeEventListener('click', pageService.restart);
});

function handleInfoClick() {
  pageService.showModal(RunnerModalName.INFO);
}

function handleModalClose() {
  pageService.hideModal();
}

function handleBackClick() {
  pageService.showModal(RunnerModalName.BACK);
}
</script>

<template>
  <div class="runner-game page">
    <TopBar
      title="Слоник Ран"
      @info-click="handleInfoClick"
      @back-click="handleBackClick"
    />

    <div class="runner-game__field">
      <div class="runner-game__info">
        <TextElement
          v-if="state.mode === 'levels'"
          class="runner-game__level"
          :text="`Уровень ${state.currentLevel} из 3`"
        />
        <TextElement
          :text="score"
          :variant="TextElementVariant.HEADLINE_1"
          class="runner-game__score"
        />
      </div>

      <div class="runner-game__screen">
        <canvas ref="canvasRef" id="runner-game" width="412px" height="183px" />
      </div>

      <div class="runner-game__control">
        <TextElement
          v-if="state.score === 0"
          text="Чтобы начать забег необходимо нажать на любую кнопку из кнопок управления."
          class="runner-game__to-start"
        />

        <div class="runner-game__buttons">
          <div class="runner-game__button" ref="buttonUpRef" @click.stop>
            <div class="runner-game__button-title">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M13 20L13 7.83L18.59 13.42L20 12L12 4L4 12L5.41 13.41L11 7.83L11 20L13 20Z"
                  fill="white"
                />
              </svg>
              <TextElement
                text="Вверх"
                :variant="TextElementVariant.SUBTITLE_1"
              />
            </div>
          </div>

          <div class="runner-game__button" ref="buttonDownRef" @click.stop>
            <div class="runner-game__button-title">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M11 4L11 16.17L5.41 10.58L4 12L12 20L20 12L18.59 10.59L13 16.17L13 4L11 4Z"
                  fill="white"
                />
              </svg>
              <TextElement
                text="Вниз"
                :variant="TextElementVariant.SUBTITLE_1"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="runner-game__audio">
    <audio ref="musicBgRef" autoplay loop>
      <source src="@assets/sounds/runner/runner-bg.mp3" type="audio/mpeg" />
    </audio>
  </div>

  <ModalWindow
    v-if="state.activeModal !== null"
    :image="state.modalWindow.image"
    :title="state.modalWindow.title"
    :text-list="state.modalWindow.textList"
    :button-list="state.modalWindow.buttonList"
    @close="handleModalClose"
  />
</template>

<style lang="scss" scoped>
* {
  user-select: none;
}

.runner-game {
  display: flex;
  flex-direction: column;
  gap: 16px;
  background: url('@/assets/images/runner/bg-game.png') top;
  background-size: cover;

  &__field {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    flex: 1 1 auto;
    gap: 24px;
  }

  &__info {
    text-align: center;
  }

  &__score {
    color: var(--color-game-yellow);
  }

  &__grid {
    width: max-content;
    margin: 0 auto;
  }

  &__control {
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    height: 200px;
    padding: 0 24px 36px;
    gap: 24px;
  }

  &__to-start {
    text-align: center;
  }

  &__buttons {
    width: 100%;
    display: flex;
    gap: 20px;
  }

  &__button {
    flex: 1 1 auto;
    cursor: pointer;
    user-select: none;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 32px 16px;
    gap: 8px;
    border: 1px solid var(--color-primary-base);
    border-radius: 8px;
  }

  &__button-title {
    display: flex;
    gap: 8px;
    align-items: center;
  }

  &__audio {
    display: none;
  }
}
</style>

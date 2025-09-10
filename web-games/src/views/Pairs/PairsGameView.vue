<script setup lang="ts">
import { onMounted, ref, type Ref } from 'vue';
import { useRouter } from 'vue-router';

import TopBar from '@/components/TopBar.vue';
import ModalWindow from '@/components/ModalWindow.vue';
import TextElement from '@/components/TextElement.vue';

import PairsModalName from '@/model/Pairs/PairsModalName';

import PairsGameService from './PairsGameService';
import PairsGrid from '@/components/Pairs/PairsGrid.vue';
import type { PairsCardModel } from '@/model/Pairs/PairsCardModel';
import getGameConfig from '@/assets/config/gameScoreConfig';

const router = useRouter();

const musicTurnRef = ref();
const musicWinRef = ref();

const musicMap: Record<string, Ref<HTMLAudioElement>> = {
  turn: musicTurnRef,
  win: musicWinRef,
};

const pageService = new PairsGameService(router, musicMap);

const state = pageService.initState();

const gameConfig = getGameConfig('pairs');
const savedTotalScore = localStorage.getItem('pairsTotalScore');

state.totalScore = savedTotalScore ? parseInt(savedTotalScore, 10) : gameConfig.startScore;
state.tryCost = gameConfig.tryCost;
state.gameComplete = localStorage.getItem('pairsGameComplete') === '1';

onMounted(() => {
  const currentLevel = parseInt(
    localStorage.getItem('pairsCurrentLevel') ?? '1',
    10,
  );

  state.currentLevel = currentLevel;

  if (currentLevel > 3) {
    pageService.showModal(PairsModalName.SUCCESS_FINAL);
  } else {
    pageService.restart();
  }
});

function handleInfoClick() {
  pageService.showModal(PairsModalName.INFO);
}

function handleModalClose() {
  pageService.hideModal();
}

function handleBackClick() {
  pageService.showModal(PairsModalName.BACK);
}

function handkeCardClick(card: PairsCardModel) {
  pageService.flipAndCheckCard(card);
}
</script>

<template>
  <div class="pairs-game page">
    <TopBar
      title="Слоник Нейро"
      @info-click="handleInfoClick"
      @back-click="handleBackClick"
    />

    <div class="pairs-game__field">
      <div v-if="state.currentLevel < 4" class="pairs-game__level">
        <TextElement
          :text="`Уровень ${state.currentLevel} из ${state.maxLevel}`"
        />
      </div>
      <PairsGrid
        :level="state.currentLevel"
        :cardList="state.cardList"
        :revealCardIdList="state.revealCardIdList"
        :selectedCardIdList="state.selectedCardIdList"
        :lockCards="state.lockCards"
        class="pairs-game__grid"
        @card-click="handkeCardClick"
      />
    </div>
  </div>

  <div class="pairs-game__audio">
    <audio ref="musicTurnRef">
      <source src="@assets/sounds/pairs/pairs-turn.mp3" type="audio/mpeg" />
    </audio>
    <audio ref="musicWinRef">
      <source src="@assets/sounds/pairs/pairs-win.mp3" type="audio/mpeg" />
    </audio>
    <audio ref="musicBgRef" vontrols autoplay loop>
      <source src="@assets/sounds/pairs/pairs-bg.mp3" type="audio/mpeg" />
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
.pairs-game {
  display: flex;
  flex-direction: column;
  gap: 16px;
  background: url('@/assets/images/pairs/bg-game.png') top;
  background-size: cover;

  &__field {
    display: flex;
    flex-direction: column;
    flex: 1 1 auto;
    gap: 24px;
  }

  &__level {
    text-align: center;
  }

  &__grid {
    width: max-content;
    margin: 0 auto;
  }

  &__audio {
    display: none;
  }
}
</style>

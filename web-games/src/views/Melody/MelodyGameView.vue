<script setup lang="ts">
import { onMounted, ref, type Ref } from 'vue';

import TopBar from '@/components/TopBar.vue';
import ModalWindow from '@/components/ModalWindow.vue';
import ButtonElement from '@/components/ButtonElement.vue';
import TextElement from '@/components/TextElement.vue';

import MelodyModalName from '@/model/Melody/MelodyModalName';

import { useRouter } from 'vue-router';
import MelodyPiano from '@/components/Melody/MelodyPiano.vue';
import MelodyGameService from './MelodyGameService';

import musicNote1 from '@/assets/sounds/melody/melody-note1.aac';
import musicNote2 from '@/assets/sounds/melody/melody-note2.aac';
import musicNote3 from '@/assets/sounds/melody/melody-note3.aac';
import musicNote4 from '@/assets/sounds/melody/melody-note4.aac';
import musicNote5 from '@/assets/sounds/melody/melody-note5.aac';
import musicNote6 from '@/assets/sounds/melody/melody-note6.aac';
import musicNote7 from '@/assets/sounds/melody/melody-note7.aac';
import musicNote8 from '@/assets/sounds/melody/melody-note8.aac';
import musicNote9 from '@/assets/sounds/melody/melody-note9.aac';
import musicNote10 from '@/assets/sounds/melody/melody-note10.aac';
import musicNote11 from '@/assets/sounds/melody/melody-note11.aac';
import musicNote12 from '@/assets/sounds/melody/melody-note12.aac';
import getGameConfig from '@/assets/config/gameScoreConfig';

const router = useRouter();

const musicMelody1Ref = ref();
const musicMelody2Ref = ref();
const musicMelody3Ref = ref();
const musicSuccessRef = ref();

const musicMap: Record<string, Ref<HTMLAudioElement>> = {
  Melody1: musicMelody1Ref,
  Melody2: musicMelody2Ref,
  Melody3: musicMelody3Ref,
  Success: musicSuccessRef,
};

const pageService = new MelodyGameService(router, musicMap);

const state = pageService.initState();

const gameConfig = getGameConfig('melody');
const savedTotalScore = localStorage.getItem('melodyTotalScore');

state.totalScore = savedTotalScore ? parseInt(savedTotalScore, 10) : gameConfig.startScore;
state.tryCost = gameConfig.tryCost;
state.gameComplete = localStorage.getItem('melodyGameComplete') === '1';

const audioContext = new window.AudioContext();
const noteBuffers: { [key: string]: AudioBuffer } = {};

const loadAudioBuffer = async (relativePath: string): Promise<AudioBuffer> => {
  const response = await fetch(relativePath);
  if (!response.ok) {
    throw new Error(`Failed to load audio file: ${relativePath}`);
  }
  const arrayBuffer = await response.arrayBuffer();
  return await audioContext.decodeAudioData(arrayBuffer);
};

const loadNotes = async () => {
  try {
    let buffer = await loadAudioBuffer(musicNote1);
    noteBuffers['note1'] = buffer;

    buffer = await loadAudioBuffer(musicNote2);
    noteBuffers['note2'] = buffer;

    buffer = await loadAudioBuffer(musicNote3);
    noteBuffers['note3'] = buffer;

    buffer = await loadAudioBuffer(musicNote4);
    noteBuffers['note4'] = buffer;

    buffer = await loadAudioBuffer(musicNote5);
    noteBuffers['note5'] = buffer;

    buffer = await loadAudioBuffer(musicNote6);
    noteBuffers['note6'] = buffer;

    buffer = await loadAudioBuffer(musicNote7);
    noteBuffers['note7'] = buffer;

    buffer = await loadAudioBuffer(musicNote8);
    noteBuffers['note8'] = buffer;

    buffer = await loadAudioBuffer(musicNote9);
    noteBuffers['note9'] = buffer;

    buffer = await loadAudioBuffer(musicNote10);
    noteBuffers['note10'] = buffer;

    buffer = await loadAudioBuffer(musicNote11);
    noteBuffers['note11'] = buffer;

    buffer = await loadAudioBuffer(musicNote12);
    noteBuffers['note12'] = buffer;
  } catch (error) {
    throw new Error(`Failed to load note: ${error}`);
  }
};

const playNoteFast = (noteNum: number) => {
  const noteKey = 'note' + noteNum;
  const buffer = noteBuffers[noteKey];

  if (buffer) {
    const source = audioContext.createBufferSource();
    source.buffer = buffer;
    source.connect(audioContext.destination);
    source.start();
  } else {
    throw new Error(`Note ${noteKey} not loaded.`);
  }
};

onMounted(() => {
  const currentLevel = parseInt(
    localStorage.getItem('melodyCurrentLevel') ?? '1',
    10,
  );
  loadNotes();
  state.currentLevel = currentLevel;

  if (currentLevel > 3) {
    pageService.showModal(MelodyModalName.SUCCESS_FINAL);
  }
});

function handleInfoClick() {
  pageService.showModal(MelodyModalName.INFO);
}

function handleMelodyButtonClick() {
  pageService.playSong();
}

function handleModalClose() {
  pageService.hideModal();
}

function handleBackClick() {
  pageService.showModal(MelodyModalName.BACK);
}

function handlePianoNoteClick(noteNumber: number) {
  pageService.countNote(noteNumber);
  playNoteFast(noteNumber);
}
</script>

<template>
  <div class="melody-game page">
    <TopBar
      title="Слоник ФаСолькин"
      @info-click="handleInfoClick"
      @back-click="handleBackClick"
    />

    <div class="melody-game__field">
      <div class="melody-game__level">
        <TextElement
          v-if="state.currentLevel < 4"
          :text="`Уровень ${state.currentLevel} из ${state.maxLevel}`"
        />
      </div>
      <div class="melody-game__control">
        <div class="melody-game__piano">
          <MelodyPiano
            :active-note="state.activeNote"
            :locked="state.isListening"
            @piano-note-click="handlePianoNoteClick"
          />
        </div>
        <div v-if="state.currentLevel < 4" class="melody-game__button">
          <ButtonElement text="ПРОСЛУШАТЬ" @click="handleMelodyButtonClick" />
          <progress
            v-if="state.isListening"
            class="melody-game__progressbar"
            :value="state.songProgress"
            :max="state.songDuration"
          />
        </div>
      </div>
    </div>
  </div>

  <div class="melody-game__audio">
    <audio ref="musicMelody1Ref">
      <source
        src="@assets/sounds/melody/melody-melody_1.mp3"
        type="audio/mpeg"
      />
    </audio>
    <audio ref="musicMelody2Ref">
      <source
        src="@assets/sounds/melody/melody-melody_2.mp3"
        type="audio/mpeg"
      />
    </audio>
    <audio ref="musicMelody3Ref">
      <source
        src="@assets/sounds/melody/melody-melody_3.mp3"
        type="audio/mpeg"
      />
    </audio>
    <audio ref="musicSuccessRef">
      <source
        src="@assets/sounds/melody/melody-succeed.mp3"
        type="audio/mpeg"
      />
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
.melody-game {
  display: flex;
  flex-direction: column;
  gap: 16px;
  background: url('@/assets/images/melody/bg-game.png') top;
  background-size: cover;

  &__field {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    flex: 1 1 auto;
  }

  &__level {
    text-align: center;
  }

  &__control {
    display: flex;
    flex-direction: column;
    gap: 40px;
    padding: 24px 11px;
  }

  &__button {
    position: relative;
    margin: 0 13px;
  }

  &__progressbar {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 56px;
    border-radius: 8px;
    color: var(--color-secondary-base);
    overflow: hidden;
    background-color: var(--color-game-gray);

    &::-moz-progress-bar {
      background: var(--color-secondary-base);
    }

    &::-webkit-progress-bar {
      background-color: var(--color-game-gray);
    }

    &::-webkit-progress-value {
      background: var(--color-secondary-base);
    }
  }

  &__audio {
    display: none;
  }
}
</style>

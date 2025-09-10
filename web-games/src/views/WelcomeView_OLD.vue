<script setup lang="ts">
import { useRouter } from 'vue-router';

import TextElement from '../components/TextElement.vue';
import ButtonElement from '../components/ButtonElement.vue';

import TextElementVariant from '@/model/TextElement/TextElementVariant';

import type { TextElementProps } from '@/model/TextElement/TextElementProps';

import pairsImg from '@/assets/images/welcome/pairs.png';
import runnerImg from '@/assets/images/welcome/runer.png';
import melodyImg from '@/assets/images/welcome/melody.png';
import wordleImg from '@/assets/images/welcome/wordle.png';

const router = useRouter();

const title: TextElementProps = {
  text: 'Привет!',
  variant: TextElementVariant.HEADLINE_1,
};

const subtitle1: TextElementProps = {
  text: 'Ты готов к весёлым испытаниям?<br>В этом наборе тебя ждут персонажи, которые проверят твою внимательность, реакцию и музыкальные способности!',
  variant: TextElementVariant.SUBTITLE_1,
};

const text1: TextElementProps = {
  text: 'Открой мир головоломок и приключений.',
  variant: TextElementVariant.BODY_2,
};

const subtitle2: TextElementProps = {
  text: 'Приятной игры и весёлого времяпрепровождения!',
  variant: TextElementVariant.SUBTITLE_1,
};

const elephText = {
  text: [
    '<img alt="Нейро" src="' +
      pairsImg +
      '" class="welcome-page__eleph-img"> Слоник Нейро — найди, что объединяет картинки!',
    '<img alt="Ран" src="' +
      runnerImg +
      '" class="welcome-page__eleph-img"> Слоник Ран — помоги слону пройти все препятствия!',
    '<img alt="ФаСолькин" src="' +
      melodyImg +
      '" class="welcome-page__eleph-img"> Слоник ФаСолькин — запомни и повтори весёлые нотки!',
    '<img alt="Айкью" src="' +
      wordleImg +
      '" class="welcome-page__eleph-img"> Слоник Айкью — угадай слово и проверь свою интуицию!',
  ],
  variant: TextElementVariant.BODY_2,
};

function handleStartButtonClick() {
  router.push({ name: 'menu' });
}
</script>

<template>
  <main class="welcome-page page">
    <div class="welcome-page__content">
      <TextElement :text="title.text" :variant="title.variant" />
      <TextElement :text="subtitle1.text" :variant="subtitle1.variant" />
      <TextElement :text="text1.text" :variant="text1.variant" />
      <div class="welcome-page__eleph-list">
        <TextElement
          v-for="(text, index) in elephText.text"
          :key="`text-${index}`"
          :text="text"
          :variant="elephText.variant"
          class="welcome-page__eleph-text"
        />
      </div>
      <TextElement :text="subtitle2.text" :variant="subtitle2.variant" />
      <ButtonElement text="ИГРАТЬ!" @click="handleStartButtonClick" />
    </div>
  </main>
</template>

<style lang="scss" scoped>
.welcome-page {
  background: url('@/assets/images/welcome/bg.png') top;

  &__content {
    display: flex;
    flex-direction: column;
    gap: 24px;
    padding: calc(236px * 100vh / 917px) 24px 24px;

    @supports (height: 100dvh) {
      padding-top: calc(236px * 100dvh / 917px);
    }
  }

  &__eleph {
    &-list {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    &-img {
      display: block;
      width: 48px;
      height: 48px;
    }

    &-text {
      display: flex;
      align-items: center;
      gap: 14px;
    }
  }
}
</style>

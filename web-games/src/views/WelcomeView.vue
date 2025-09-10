<script setup lang="ts">
import { useRouter } from 'vue-router';

import TextElement from '../components/TextElement.vue';
import ButtonElement from '../components/ButtonElement.vue';

import TextElementVariant from '@/model/TextElement/TextElementVariant';

import type { TextElementProps } from '@/model/TextElement/TextElementProps';

const router = useRouter();

const title: TextElementProps = {
  text: 'Привет!',
  variant: TextElementVariant.HEADLINE_1,
};

const subtitle1: TextElementProps = {
  text: 'Ты готов к приключениям?',
  variant: TextElementVariant.SUBTITLE_1,
};

const textList: Array<TextElementProps> = [
  {
    text: 'В этой игре тебя ждут новые герои Слоновселенной и каждый из них обладает уникальным талантом.',
    variant: TextElementVariant.BODY_2,
  },
  {
    text: 'Скорее начинай игру, ведь внутри спрятаны разные задания. Пройдя их, ты не только заведешь новых друзей, но и раскроешь в себе удивительные способности!',
    variant: TextElementVariant.BODY_2,
  },
  {
    text: 'У тебя все получится!',
    variant: TextElementVariant.BODY_2,
  },
];

function handleStartButtonClick() {
  router.push({ name: 'menu' });
}
</script>

<template>
  <main class="welcome-page page">
    <video controls class="welcome-page__video">
      <source
        src="https://elephant-game.ru/video/welcome.mp4"
        type="video/mp4"
      />
    </video>

    <div class="welcome-page__content">
      <TextElement :text="title.text" :variant="title.variant" />

      <TextElement :text="subtitle1.text" :variant="subtitle1.variant" />

      <div class="welcome-page__text">
        <TextElement
          v-for="(text, index) in textList"
          :key="`text-${index}`"
          :text="text.text"
          :variant="text.variant"
        />
      </div>

      <ButtonElement text="Полетееееели!" @click="handleStartButtonClick" />
    </div>
  </main>
</template>

<style lang="scss" scoped>
.welcome-page {
  background: url('@/assets/images/welcome/bg.png') top;

  &__video {
    display: flex;
    width: 100%;
    aspect-ratio: 320/176;
    background-color: black;
  }

  &__content {
    display: flex;
    flex-direction: column;
    gap: 24px;
    padding: 32px 24px 24px;
  }

  &__text {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
}
</style>

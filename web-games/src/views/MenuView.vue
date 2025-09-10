<script setup lang="ts">
import { useRouter } from 'vue-router';

import TextElementVariant from '@/model/TextElement/TextElementVariant';

import TextElement from '../components/TextElement.vue';
import ButtonElement from '../components/ButtonElement.vue';
import pairsImg from '@/assets/images/menu/pairs.png';
import runnerImg from '@/assets/images/menu/runer.png';
import melodyImg from '@/assets/images/menu/melody.png';
import wordleImg from '@/assets/images/menu/wordle.png';

const router = useRouter();

const buttonList = [
  {
    text: 'Слоник Нейро',
    img: pairsImg,
    variant: TextElementVariant.HEADLINE_3,
    to: {
      name: 'pairsStart',
    },
  },
  {
    text: 'Слоник Ран',
    img: runnerImg,
    variant: TextElementVariant.HEADLINE_3,
    to: {
      name: 'runnerStart',
    },
  },
  {
    text: 'Слоник ФаСолькин',
    img: melodyImg,
    variant: TextElementVariant.HEADLINE_3,
    to: {
      name: 'melodyStart',
    },
  },
  {
    text: 'Слоник Айкью',
    img: wordleImg,
    variant: TextElementVariant.HEADLINE_3,
    to: {
      name: 'wordleStart',
    },
  },
];

function handleResultButtonClick() {
  router.push({ name: 'result' });
}

function handleMenuButtonClick(buttonName: string) {
  // @ts-expect-error TS не видит ym
  ym(99025069, 'reachGoal', 'menu_button', { button_name: buttonName });
}
</script>

<template>
  <main class="menu-page page">
    <div class="menu-page__content">
      <div class="menu-page__button-list">
        <router-link
          v-for="(button, index) in buttonList"
          :key="`button-${index}`"
          :to="button.to"
          class="menu-page__button"
          @click="handleMenuButtonClick(button.text)"
        >
          <div class="menu-page__button-img">
            <img :src="button.img" :alt="button.text" />
          </div>
          <TextElement
            :text="button.text"
            :variant="button.variant"
            class="menu-page__button-text"
          />
        </router-link>
      </div>

      <ButtonElement
        class="menu-page__result"
        text="РЕЗУЛЬТАТЫ"
        @click="handleResultButtonClick"
      />
    </div>
    <audio ref="musicBgRef" vontrols autoplay loop>
      <source src="@assets/sounds/menu-bg.mp3" type="audio/mpeg" />
    </audio>
  </main>
</template>

<style lang="scss" scoped>
.menu-page {
  background: url('@/assets/images/menu/bg.png') top;

  &__content {
    display: flex;
    flex-direction: column;
    height: 100%;
    gap: 24px;
    padding: calc(236px * 100vh / 917px) 24px 24px;

    @supports (height: 100dvh) {
      padding-top: calc(236px * 100dvh / 917px);
    }
  }

  &__button-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  &__button {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-radius: 8px;
    background-color: var(--color-primary-medium);
    padding: 0 32px 0 0;
    text-decoration: none;
    height: calc(132px * 100vh / 917px);
    max-height: 132px;

    @supports (height: 100dvh) {
      height: calc(132px * 100dvh / 917px);
    }

    &-img {
      width: 180px;
      height: 100%;

      img {
        max-width: 100%;
        max-height: 100%;
      }
    }

    &-text {
      width: min-content;
      text-align: right;
    }
  }

  &__result {
    margin-top: auto;
  }
}
</style>

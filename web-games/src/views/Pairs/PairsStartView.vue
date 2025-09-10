<script setup lang="ts">
import TopBar from '@/components/TopBar.vue';
import ButtonElement from '@/components/ButtonElement.vue';
import TextElement from '@/components/TextElement.vue';

import type { TextElementProps } from '@/model/TextElement/TextElementProps';
import TextElementVariant from '@/model/TextElement/TextElementVariant';
import { useRouter } from 'vue-router';

const router = useRouter();

const title: TextElementProps = {
  text: 'Привет!',
  variant: TextElementVariant.HEADLINE_1,
};

const subtitle: TextElementProps = {
  text: '',
  variant: TextElementVariant.SUBTITLE_1,
};

const instruction: Array<string> = [
  'Привет, это я – Слоник Нейро и ты попал в мир памяти и внимательности!',
  'Я знаю обо всем свете, моя память-целая библиотека событий. А сможешь ли ты похвастаться хорошей памятью и пройти мою игру?',
  'Открывай карточки, находи парные изображения. Чем меньше попыток- тем больше баллов ты сможешь заработать. Да прибудет с тобой память!',
];

function handleStartButtonClick() {
  router.push({ name: 'pairsGame' });
}

function handleBackClick() {
  router.push({ name: 'menu' });
}
</script>

<template>
  <div class="pairs-start page">
    <TopBar
      :showInfoIcon="false"
      title="Слоник Нейро"
      @back-click="handleBackClick"
    />

    <div class="pairs-start__main">
      <img
        class="pairs-start__eleph"
        src="@/assets/images/pairs/eleph-happy.png"
      />
      <div class="pairs-start__content">
        <TextElement :text="title.text" :variant="title.variant" />
        <TextElement :text="subtitle.text" :variant="subtitle.variant" />
        <div class="pairs-start__instruction">
          <TextElement
            v-for="(text, index) in instruction"
            :key="`instruction-${index}`"
            :text="text"
          />
        </div>

        <ButtonElement
          class="pairs-start__button"
          text="ПОЕХАЛИ!"
          @click="handleStartButtonClick"
        />
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.pairs-start {
  &__main {
    display: flex;
    flex-direction: column;
    background: url('@/assets/images/pairs/bg-start.png') top;
    background-size: cover;
  }

  &__eleph {
    position: relative;
    top: -32px;
    display: block;
    margin: 0 auto -32px;
  }

  &__content {
    flex: 1 1 100%;
    display: flex;
    flex-direction: column;
    gap: 24px;
    padding: 12px 24px 24px;
  }

  &__instruction {
    display: flex;
    flex-direction: column;
    gap: 12px;

    &-row {
      display: flex;
      align-items: center;
      gap: 12px;
    }
  }

  &__button {
    margin-top: auto;
  }
}
</style>

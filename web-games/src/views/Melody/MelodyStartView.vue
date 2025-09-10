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
  'Добро пожаловать в Музыкальную Вселенную – мелодию для неё пишет слоник ФаСолькин!',
  'Слушай музыку, запоминай ноты и постарайся повторить их за ушастым композитором.',
  'С каждым уровнем мелодии будут становиться всё сложнее, но мы знаем, ты справишься!',
  'Начнём музыкальное приключение? 🎶',
];

function handleStartButtonClick() {
  router.push({ name: 'melodyGame' });
}

function handleBackClick() {
  router.push({ name: 'menu' });
}
</script>

<template>
  <div class="melody-start page">
    <TopBar
      :showInfoIcon="false"
      title="Слоник ФаСолькин"
      @back-click="handleBackClick"
    />

    <div class="melody-start__main">
      <img
        class="melody-start__eleph"
        src="@/assets/images/melody/eleph-happy.png"
      />
      <div class="melody-start__content">
        <TextElement :text="title.text" :variant="title.variant" />
        <TextElement :text="subtitle.text" :variant="subtitle.variant" />
        <div class="melody-start__instruction">
          <TextElement
            v-for="(text, index) in instruction"
            :key="`instruction-${index}`"
            :text="text"
          />
        </div>

        <ButtonElement
          class="melody-start__button"
          text="ПОЕХАЛИ!"
          @click="handleStartButtonClick"
        />
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.melody-start {
  &__main {
    display: flex;
    flex-direction: column;
    background: url('@/assets/images/melody/bg-start.png') top;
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

  &__color {
    width: 24px;
    height: 40px;
    flex: 0 0 auto;
    border-radius: 4px;

    &_success {
      background-color: var(--color-game-green);
    }

    &_missposition {
      background-color: var(--color-primary-ligh);
    }

    &_error {
      background-color: var(--color-game-gray);
    }
  }

  &__button {
    margin-top: auto;
  }
}
</style>

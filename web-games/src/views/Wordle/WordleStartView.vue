<script setup lang="ts">
import TopBar from '@/components/TopBar.vue';
import ButtonElement from '@/components/ButtonElement.vue';
import TextElement from '@/components/TextElement.vue';

import type { TextElementProps } from '@/model/TextElement/TextElementProps';
import TextElementVariant from '@/model/TextElement/TextElementVariant';
import { useRouter } from 'vue-router';

const router = useRouter();

const title: TextElementProps = {
  text: 'Добро пожаловать в гости к Слонику Буквоеду!',
  variant: TextElementVariant.HEADLINE_1,
};

const subtitle: TextElementProps = {
  text: '',
  variant: TextElementVariant.SUBTITLE_1,
};

const instruction: Array<string> = [
  'Ты готов проверить свой словарный запас и смекалку? Слоник Буквоед придумал игру, в которой тебе предстоит угадать три скрытых слова. На каждое слово у тебя будет шесть попыток!',
];

const instructionColors: Array<{ text: string; color: string }> = [
  {
    text: 'Зеленый — буква на своём месте!',
    color: 'success',
  },
  {
    text: 'Сиреневый — буква есть в слове, но не на своём месте!',
    color: 'missposition',
  },
  {
    text: 'Серый — такой буквы нет в загаданном слове. Попробуй придумать другие слова, не используя эту букву.',
    color: 'error',
  },
];

function handleStartButtonClick() {
  router.push({ name: 'wordleGame' });
}

function handleBackClick() {
  router.push({ name: 'menu' });
}
</script>

<template>
  <div class="wordle-start page">
    <TopBar
      :showInfoIcon="false"
      title="Слоник Айкью"
      @back-click="handleBackClick"
    />

    <div class="wordle-start__main">
      <img
        class="wordle-start__eleph"
        src="@/assets/images/wordle/eleph-happy.png"
      />
      <div class="wordle-start__content">
        <TextElement :text="title.text" :variant="title.variant" />
        <TextElement :text="subtitle.text" :variant="subtitle.variant" />
        <div class="wordle-start__instruction">
          <TextElement
            v-for="(text, index) in instruction"
            :key="`instruction-${index}`"
            :text="text"
          />
        </div>

        <div class="wordle-start__instruction">
          <div
            v-for="(instruction, index) in instructionColors"
            :key="`color-${index}`"
            class="wordle-start__instruction-row"
          >
            <div
              :class="`wordle-start__color wordle-start__color_${instruction.color}`"
            />
            <TextElement :text="instruction.text" />
          </div>
        </div>

        <ButtonElement
          text="ПОЕХАЛИ!"
          class="wordle-start__button"
          @click="handleStartButtonClick"
        />
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.wordle-start {
  &__main {
    display: flex;
    flex-direction: column;
    background: url('@/assets/images/wordle/bg-start.png') top;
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

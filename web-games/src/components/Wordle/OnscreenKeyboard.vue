<script setup lang="ts">
import { onUnmounted, type PropType } from 'vue';

import TextElementVariant from '@/model/TextElement/TextElementVariant';

import type { OnscreenKeyboardKnownLatters } from '@/model/Wordle/OnscreenKeyboard/OnscreenKeyboardKnownLatters';

import TextElement from '../TextElement.vue';

const props = defineProps({
  knownLatters: Array as PropType<OnscreenKeyboardKnownLatters>,
  isSubmitAvalable: Boolean,
});

const emits = defineEmits(['keyClick']);

const keyboard = [
  ['й', 'ц', 'у', 'к', 'е', 'н', 'г', 'ш', 'щ', 'з', 'х', 'ъ'],
  ['ф', 'ы', 'в', 'а', 'п', 'р', 'о', 'л', 'д', 'ж', 'э'],
  ['enter', 'я', 'ч', 'с', 'м', 'и', 'т', 'ь', 'б', 'ю', 'delete'],
];

function getClasses(key: string): Array<string> {
  let additionalClass: string | null = null;

  const knownLatter = props.knownLatters?.find(
    knownLatter => knownLatter.latter.toLowerCase() === key.toLowerCase(),
  );

  if (knownLatter) {
    additionalClass = `keyboard__key_${knownLatter.variant}`;
  }

  return [
    'keyboard__key',
    `keyboard__key_${key}`,
    additionalClass,
    key === 'enter'
      ? `keyboard__key_${props.isSubmitAvalable ? 'available' : 'locked'}`
      : null,
  ].filter(item => item !== null);
}

function nativeKeyboardSupport(event: KeyboardEvent) {
  const { key } = event;
  let keyToEmit = key;

  if (key === 'Enter') {
    keyToEmit = 'enter';
  }

  if (['Delete', 'Backspace'].includes(key)) {
    keyToEmit = 'delete';
  }

  if (keyboard.flat().includes(keyToEmit) || /^[A-Za-z]$/.test(keyToEmit)) {
    emits('keyClick', keyToEmit);
  }
}

window.addEventListener('keyup', nativeKeyboardSupport);

onUnmounted(() => {
  window.removeEventListener('keyup', nativeKeyboardSupport);
});
</script>

<template>
  <div class="keyboard">
    <div
      v-for="(row, index) in keyboard"
      :key="`keyboard-row-${index}`"
      class="keyboard__row"
    >
      <button
        v-for="key in row"
        :key="`key-${key}`"
        :class="getClasses(key)"
        @click="emits('keyClick', key)"
      >
        <svg
          v-if="key === 'enter'"
          class="keyboard__icon"
          width="25"
          height="24"
          viewBox="0 0 25 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9.295 15.875L5.125 11.705L3.705 13.115L9.295 18.705L21.295 6.70504L19.885 5.29504L9.295 15.875Z"
            fill="white"
          />
        </svg>

        <svg
          v-else-if="key === 'delete'"
          class="keyboard__icon"
          width="25"
          height="24"
          viewBox="0 0 25 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M8.49744 6L3.44744 12L8.49744 18H20.5V6H8.49744ZM8.18718 4C7.79376 4 7.42042 4.17375 7.16708 4.47475L1.55597 11.1414C1.13833 11.6376 1.13833 12.3624 1.55597 12.8586L7.16708 19.5253C7.42042 19.8263 7.79376 20 8.18718 20H21.1667C21.903 20 22.5 19.403 22.5 18.6667V5.33333C22.5 4.59695 21.903 4 21.1667 4H8.18718ZM17.2071 8.62623C17.5976 9.01675 17.5976 9.64992 17.2071 10.0404L15.2475 12L17.2071 13.9596C17.5976 14.3501 17.5976 14.9832 17.2071 15.3738C16.8166 15.7643 16.1834 15.7643 15.7929 15.3738L13.8333 13.4142L11.8738 15.3738C11.4832 15.7643 10.8501 15.7643 10.4595 15.3738C10.069 14.9832 10.069 14.3501 10.4595 13.9596L12.4191 12L10.4595 10.0404C10.069 9.64992 10.069 9.01675 10.4595 8.62623C10.8501 8.2357 11.4832 8.2357 11.8738 8.62623L13.8333 10.5858L15.7929 8.62623C16.1834 8.2357 16.8166 8.2357 17.2071 8.62623Z"
            fill="white"
          />
        </svg>

        <TextElement
          v-else
          :text="key"
          :variant="TextElementVariant.SUBTITLE_1"
        />
      </button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.keyboard {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: min(calc(16px * 100vh / 800px), 16px);

  @supports (height: 100dvh) {
    gap: min(calc(16px * 100dvh / 800px), 16px);
  }

  &__row {
    display: flex;
    gap: 2px;
  }

  &__key {
    display: flex;
    align-items: center;
    justify-content: center;
    width: calc(31px * 100vw / 412px);
    max-width: 31px;
    height: calc(48px * 100vh / 800px);
    max-height: 48px;
    border: 1px solid var(--color-disabled);
    border-radius: 4px;
    cursor: pointer;
    background-color: transparent;
    appearance: none;
    transition: all 0.2s ease-in;
    text-transform: uppercase;

    @supports (height: 100dvh) {
      height: calc(48px * 100dvh / 800px);
    }

    &:hover {
      border-color: var(--color-medium-emphasis);
    }

    &:active {
      border-color: var(--color-high-emphasis);
    }

    &_correct {
      border-color: transparent;
      background-color: var(--color-game-green);
    }

    &_missPosition {
      border-color: transparent;
      background-color: var(--color-primary-base);
    }

    &_error {
      border-color: transparent;
      background-color: var(--color-game-gray);
    }

    &_enter,
    &_delete {
      width: calc(48px * 100vw / 412px);
      max-width: 48px;
    }

    &_available {
      background-color: var(--color-secondary-base);
      border-color: var(--color-secondary-base);
    }

    &_locked {
      background-color: var(--color-game-gray);
    }
  }

  &__icon svg {
    display: block;
  }
}
</style>

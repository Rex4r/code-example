<script setup lang="ts">
import { computed } from 'vue';

import type { TopBarProps } from '@/model/TopBar/TopBarProps';
import type { TextElementProps } from '@/model/TextElement/TextElementProps';

import TextElementVariant from '@/model/TextElement/TextElementVariant';

import TextElement from './TextElement.vue';

const props = withDefaults(defineProps<TopBarProps>(), {
  title: '',
  showInfoIcon: true,
});

const emit = defineEmits(['backClick', 'infoClick']);

const title = computed<TextElementProps>(() => ({
  text: props.title,
  variant: TextElementVariant.HEADLINE_3,
}));

function handleBackClick() {
  emit('backClick');
}

function handleInfoClick() {
  emit('infoClick');
}
</script>

<template>
  <div class="top-bar">
    <div class="top-bar__block top-bar__block_left">
      <div class="top-bar_icon" @click="handleBackClick">
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M26.6666 14.6667H10.44L17.8933 7.21337L16 5.33337L5.33331 16L16 26.6667L17.88 24.7867L10.44 17.3334H26.6666V14.6667Z"
            fill="white"
          />
        </svg>
      </div>
    </div>

    <div class="top-bar__block top-bar__block_center">
      <TextElement :text="title.text" :variant="title.variant" />
    </div>

    <div class="top-bar__block top-bar__block_right">
      <div class="top-bar_icon" @click="handleInfoClick">
        <svg
          v-if="showInfoIcon"
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M16.0133 29.3334C23.3733 29.3334 29.3333 23.36 29.3333 16C29.3333 8.64004 23.3733 2.66671 16.0133 2.66671C8.63998 2.66671 2.66665 8.64004 2.66665 16C2.66665 23.36 8.63998 29.3334 16.0133 29.3334ZM14.6666 14.6667L14.6666 22.6667H17.3333V14.6667H14.6666ZM14.6666 9.33337V12L17.3333 12V9.33337L14.6666 9.33337ZM26.6666 16C26.6666 10.1067 21.8933 5.33337 16 5.33337C10.1066 5.33337 5.33331 10.1067 5.33331 16C5.33331 21.8934 10.1066 26.6667 16 26.6667C21.8933 26.6667 26.6666 21.8934 26.6666 16Z"
            fill="white"
          />
        </svg>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: calc(88px * 100vh / 800px);
  max-height: 88px;
  padding: 0 16px;
  border-bottom: 1px solid var(--color-light);
  background-color: var(--color-primary-medium);

  @supports (height: 100dvh) {
    height: calc(88px * 100dvh / 800px);
  }

  &_icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 64px;
    height: 64px;

    svg {
      cursor: pointer;
    }

    path {
      transition: fill 0.2s ease-in;
    }

    &:hover {
      path {
        fill: var(--color-medium-emphasis);
      }
    }

    &:active {
      path {
        fill: var(--color-high-emphasis);
      }
    }
  }
}
</style>

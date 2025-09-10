<script setup lang="ts">
import { computed } from 'vue';
import TextElement from '../TextElement.vue';
import TextElementVariant from '@/model/TextElement/TextElementVariant';
import type { LatterBoxProps } from '@/model/Wordle/LatterBox/LatterBoxProps';
import LatterBoxVariant from '@/model/Wordle/LatterBox/LatterBoxVariant';

const props = withDefaults(defineProps<LatterBoxProps>(), {
  latter: '',
  variant: LatterBoxVariant.EMPTY,
  isActive: false,
});

const latter = computed(() => ({
  text: props.latter,
  variant: TextElementVariant.HEADLINE_1,
}));

const classes = computed(() => [
  'latter-box',
  `latter-box_variant_${props.variant}`,
  props.isActive ? 'latter-box_is-active' : null,
]);
</script>

<template>
  <div :class="classes">
    <TextElement :text="latter.text" :variant="latter.variant" />
  </div>
</template>

<style lang="scss" scoped>
.latter-box {
  display: flex;
  align-items: center;
  justify-content: center;
  width: calc(60px * 100vw / 412px);
  max-width: 60px;
  height: calc(72px * 100vh / 800px);
  max-height: 72px;
  border: 1px solid transparent;
  border-radius: 4px;
  text-transform: uppercase;
  transition: all 0.2s ease-in;

  @supports (height: 100dvh) {
    height: calc(72px * 100dvh / 800px);
  }

  &_variant {
    &_empty {
      border-color: var(--color-medium-emphasis);

      &.latter-box_is-active {
        border-color: var(--color-high-emphasis);
      }
    }

    &_correct {
      background-color: var(--color-game-green);
    }

    &_missPosition {
      background-color: var(--color-primary-base);
    }

    &_error {
      background-color: var(--color-game-gray);
    }
  }
}
</style>

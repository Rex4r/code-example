<script setup lang="ts">
import { computed } from 'vue';

import TextElement from '../components/TextElement.vue';
import TextElementVariant from '@/model/TextElement/TextElementVariant';
import type { TextElementProps } from '@/model/TextElement/TextElementProps';
import ButtonElementVariant from '@/model/ButtonElement/ButtonElementVariant';
import type { ButtonElementProps } from '@/model/ButtonElement/ButtonElementProps';

const props = withDefaults(defineProps<ButtonElementProps>(), {
  text: '',
  variant: ButtonElementVariant.FILLED,
  isDisabled: false,
});

const classes = computed(() => [
  'button-element',
  `button-element_variant-${props.variant}`,
]);

const textElement = computed<TextElementProps>(() => ({
  text: props.text,
  variant: TextElementVariant.BUTTON,
}));
</script>

<template>
  <button :class="classes">
    <TextElement :text="textElement.text" :variant="textElement.variant" />
  </button>
</template>

<style lang="scss">
.button-element {
  appearance: none;
  border: none;
  outline: none;
  width: 100%;
  padding: 16px;
  border-radius: 8px;
  transition: 0.2s ease;
  cursor: pointer;
  transition: fill 0.2s ease-in;
  text-transform: uppercase;

  &_variant {
    &-filled {
      background-color: var(--color-secondary-base);

      &:hover {
        background-color: var(--color-secondary-medium);
      }

      &:active {
        background-color: var(--color-secondary-dark);
      }
    }

    &-outline {
      background-color: transparent;
      border: 2px solid var(--color-light);

      &:hover {
        border-color: var(--color-medium-emphasis);
      }

      &:active {
        border-color: var(--color-high-emphasis);
      }
    }

    &-clear {
      background-color: transparent;
      border: 2px solid transparent;

      &:hover {
        border-color: var(--color-disabled);
      }

      &:active {
        border-color: var(--color-medium-emphasis);
      }
    }
  }
}
</style>

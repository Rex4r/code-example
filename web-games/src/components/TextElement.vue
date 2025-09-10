<script setup lang="ts">
import { computed } from 'vue';

import TextElementVariant from '@/model/TextElement/TextElementVariant';

import type { TextElementProps } from '@/model/TextElement/TextElementProps';

const props = withDefaults(defineProps<TextElementProps>(), {
  text: '',
  variant: TextElementVariant.BODY_2,
});

const classes = computed(() => [
  'text-element',
  `text-element_variant-${props.variant}`,
]);
</script>

<template>
  <div v-html="props.text" :class="classes" />
</template>

<style lang="scss">
.text-element {
  color: var(--color-high-emphasis);

  &_variant {
    &-headline1 {
      font-weight: 600;
      font-size: 32px;
      line-height: 36px;
    }

    &-headline2 {
      font-weight: 600;
      font-size: 28px;
      line-height: 32px;
    }

    &-headline3 {
      font-weight: 600;
      font-size: 24px;
      line-height: 28px;
    }

    &-subtitle1 {
      font-weight: 600;
      font-size: 18px;
      line-height: 24px;
    }

    &-subtitle2 {
      font-weight: 600;
      font-size: 16px;
      line-height: 20px;
    }

    &-body1 {
      font-weight: 400;
      font-size: 18px;
      line-height: 24px;
    }

    &-body2 {
      font-weight: 400;
      font-size: 16px;
      line-height: 20px;
    }

    &-button {
      font-weight: 600;
      font-size: 18px;
      line-height: 24px;
    }

    &-caption {
      font-weight: 400;
      font-size: 14px;
      line-height: 20px;
    }
  }
}
</style>

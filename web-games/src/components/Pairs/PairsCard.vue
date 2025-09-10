<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps({
  level: Number,
  value: Number,
  active: Boolean,
});

const emits = defineEmits(['cardClick']);

const classes = computed(() => [
  'pairs-card',
  `pairs-card_${props.level && props.level <= 3 ? props.level : 3}-${props.value}`,
  props.active ? 'pairs-card_active' : null,
]);
</script>

<template>
  <div :class="classes" @click="emits('cardClick')">
    <div class="pairs-card__inner">
      <div class="pairs-card__front" />
      <div class="pairs-card__back" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.pairs-card {
  background-color: transparent;
  height: calc(108px * 100vh / 917px);
  display: flex;
  aspect-ratio: 1/1;
  perspective: 1000px;
  cursor: pointer;

  &_active {
    pointer-events: none;
  }

  &__inner {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    transition: transform 0.5s;
    transform-style: preserve-3d;
  }

  &_active &__inner {
    transform: rotateY(180deg);
  }

  &__front,
  &__back {
    position: absolute;
    width: 100%;
    height: 100%;
    -webkit-backface-visibility: hidden;
    backface-visibility: hidden;
    background-size: contain;
    background-repeat: no-repeat;
  }

  &__front {
    transform: rotateY(180deg);
  }

  @for $i from 1 through 4 {
    &_1-#{$i} &__front {
      background-image: url('@/assets/images/pairs/level1/card0' + #{$i} + '.svg');
    }
  }

  @for $i from 1 through 6 {
    &_2-#{$i} &__front {
      background-image: url('@/assets/images/pairs/level2/card0' + #{$i} + '.svg');
    }
  }

  @for $i from 1 through 9 {
    &_3-#{$i} &__front {
      background-image: url('@/assets/images/pairs/level3/card0' + #{$i} + '.svg');
    }
  }

  &__back {
    background-image: url('@/assets/images/pairs/card-back.svg');
  }

  @media screen and (min-width: 601px) {
    &:hover &__back {
      background-image: url('@/assets/images/pairs/card-back-active.svg');
    }
  }
}
</style>

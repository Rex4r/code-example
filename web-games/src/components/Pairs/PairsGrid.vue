<script setup lang="ts">
import { computed, type PropType } from 'vue';
import type { PairsCardModel } from '@/model/Pairs/PairsCardModel';
import PairsCard from './PairsCard.vue';

const emits = defineEmits(['cardClick']);

const props = defineProps({
  level: Number,
  cardList: Array as PropType<Array<PairsCardModel>>,
  revealCardIdList: Array as PropType<Array<number>>,
  selectedCardIdList: Array as PropType<Array<number>>,
  lockCards: Boolean,
});

const classes = computed(() => [
  'pairs-grid',
  `pairs-grid_level-${props.level}`,
  props.lockCards ? 'pairs-grid_locked' : null,
]);

function isCardActive(card: PairsCardModel): boolean {
  const activeCardIdList = [];

  if (props.revealCardIdList) {
    activeCardIdList.push(...props.revealCardIdList);
  }

  if (props.selectedCardIdList) {
    activeCardIdList.push(...props.selectedCardIdList);
  }

  return activeCardIdList.includes(card.id);
}
</script>

<template>
  <div :class="classes">
    <PairsCard
      v-for="(card, index) in cardList"
      :key="`card-${card.id}`"
      :level="level"
      :value="card.value"
      :active="isCardActive(card)"
      :class="`pairs-grid__card pairs-grid__card_${index}`"
      @cardClick="emits('cardClick', card)"
    />
  </div>
</template>

<style lang="scss" scoped>
.pairs-grid {
  display: grid;
  grid-gap: 8px;
  grid-template-columns: repeat(3, 1fr);

  &_locked {
    pointer-events: none;
  }

  &_level-1 {
    grid-template-areas:
      'card1 card2 card3'
      'card4 empty card5'
      'card6 card7 card8';
  }

  @for $i from 0 through 7 {
    &_level-1 &__card_#{$i} {
      grid-area: card#{$i + 1};
    }
  }
}
</style>

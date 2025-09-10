<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps({
  activeNote: [Number, null],
  locked: Boolean,
});

const emits = defineEmits(['pianoNoteClick']);

const classes = computed(() => [
  'melody-piano',
  props.locked ? 'melody-piano_locked' : null,
]);

function getClasses(note: number): Array<string> {
  const blackNoteList = [2, 4, 7, 9, 11];
  const colorClass = blackNoteList.includes(note)
    ? 'melody-piano__note_black'
    : 'melody-piano__note_white';

  return [
    'melody-piano__note',
    colorClass,
    `${colorClass}_${note}`,
    note === props.activeNote ? `${colorClass}_active` : null,
  ].filter((className: string | null) => className !== null);
}
</script>

<template>
  <div :class="classes">
    <div
      v-for="note in 12"
      :key="`note-white-${note}`"
      :class="getClasses(note)"
      @click="emits('pianoNoteClick', note)"
    />
  </div>
</template>

<style lang="scss" scoped>
.melody-piano {
  position: relative;
  display: flex;
  gap: 2px;
  height: 200px;
  width: 100%;

  &_locked {
    pointer-events: none;
  }

  &__note {
    cursor: pointer;

    &_white {
      height: 100%;
      width: calc(54 / 390 * 100%);
      background-color: var(--color-high-emphasis);
      border-radius: 4px;

      &:hover {
        background-color: var(--color-medium-emphasis);
      }

      &:active,
      &_active {
        background-color: var(--color-primary-ligh);
      }
    }

    &_black {
      position: absolute;
      width: calc(32 / 390 * 100%);
      height: 62%;
      background-color: black;
      border-radius: 2px;

      &_2 {
        left: calc(39 / 390 * 100%);
      }

      &_4 {
        left: calc(95 / 390 * 100%);
      }

      &_7 {
        left: calc(207 / 390 * 100%);
      }

      &_9 {
        left: calc(263 / 390 * 100%);
      }

      &_11 {
        left: calc(319 / 390 * 100%);
      }

      &:hover {
        background-color: var(--color-primary-medium);
      }

      &:active,
      &_active {
        background-color: var(--color-primary-ligh);
      }
    }
  }
}
</style>

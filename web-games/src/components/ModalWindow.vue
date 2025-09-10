<script setup lang="ts">
import TextElementVariant from '@/model/TextElement/TextElementVariant';

import type { ModalWindowProps } from '@/model/ModalWindow/ModalWindowProps';
import type { TextElementProps } from '@/model/TextElement/TextElementProps';

import ButtonElement from './ButtonElement.vue';
import TextElement from './TextElement.vue';

const props = defineProps<ModalWindowProps>();

const emits = defineEmits(['close']);

const title: TextElementProps = {
  text: props.title ?? '',
  variant: TextElementVariant.HEADLINE_1,
};
</script>

<template>
  <div class="modal-window">
    <div class="modal-window__bg" @click="emits('close')"></div>
    <div class="modal-window__area">
      <div v-if="props.image" class="modal-window__image">
        <img :src="props.image" :alt="props.title" />
      </div>

      <div class="modal-window__content">
        <div v-if="props.title" class="modal-window__title">
          <TextElement :text="title.text" :variant="title.variant" />
        </div>

        <div
          v-if="props.textList && props.textList.length > 0"
          class="modal-window__text"
        >
          <TextElement
            v-for="(text, index) in props.textList"
            :key="`text-${index}`"
            :text="text"
            :variant="TextElementVariant.BODY_1"
            class="modal-window__text-element"
          />
        </div>

        <div
          v-if="props.buttonList && props.buttonList.length > 0"
          class="modal-window__buttons"
        >
          <ButtonElement
            v-for="(button, index) in props.buttonList"
            :key="`button-${index}`"
            :text="button.text"
            :variant="button.variant"
            :is-disabled="button.isDisabled"
            @click="button.handler"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.modal-window {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: flex-start;
  justify-content: center;

  &__bg {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: var(--color-primary-dark);
    opacity: 70%;
  }

  &__area {
    margin-top: 88px;
    position: relative;
    width: 372px;
    max-width: calc(100% - 40px);
    max-height: calc(100% - 88px - 20px);
    background-color: var(--color-primary-base);
    border-radius: 10px;
    overflow-y: auto;
    overflow-x: hidden;
  }

  &__image {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 288px;

    img {
      display: block;
    }
  }

  &__content {
    display: flex;
    flex-direction: column;
    gap: 32px;
    padding: 32px 24px;
  }

  &__image + &__content {
    padding-top: 0;
  }

  &__text {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__text-element {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  &__buttons {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  @media screen and (max-width: 600px) {
    &__area {
      @supports (height: 100dvh) {
        margin-top: calc(88px * 100dvh / 800px);
      }
    }
  }
}
</style>

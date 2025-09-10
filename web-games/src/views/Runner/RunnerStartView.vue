<script setup lang="ts">
import TopBar from '@/components/TopBar.vue';
import ButtonElement from '@/components/ButtonElement.vue';
import TextElement from '@/components/TextElement.vue';

import type { TextElementProps } from '@/model/TextElement/TextElementProps';
import TextElementVariant from '@/model/TextElement/TextElementVariant';
import { useRouter } from 'vue-router';

const router = useRouter();

const title: TextElementProps = {
  text: 'Привет!',
  variant: TextElementVariant.HEADLINE_1,
};

const subtitle: TextElementProps = {
  text: '',
  variant: TextElementVariant.SUBTITLE_1,
};

const instruction: Array<string> = [
'Добро пожаловать во вселенную спорта, ловкости и бодрости! Суету в этом мире наводит Слоник Ран, которому никогда не сидится на месте и каждый день он бежит на поиск новых приключений.',
'Помоги ему справиться с новым заданием — нужно добраться до финиша, избегая ловушки и перепрыгивая через препятствия!',
'Быстрая реакция и ловкость — твои лучшие помощники в этой игре!',
'Погнали?! 🐘💨',
];

function handleStartButtonClick() {
  router.push({ name: 'runnerGame' });
}

function handleBackClick() {
  router.push({ name: 'menu' });
}
</script>

<template>
  <div class="runner-start page">
    <TopBar
      :showInfoIcon="false"
      title="Слоник Ран"
      @back-click="handleBackClick"
    />

    <div class="runner-start__main">
      <img
        class="runner-start__eleph"
        src="@/assets/images/runner/eleph-happy.png"
      />
      <div class="runner-start__content">
        <TextElement :text="title.text" :variant="title.variant" />
        <TextElement :text="subtitle.text" :variant="subtitle.variant" />
        <div class="runner-start__instruction">
          <TextElement
            v-for="(text, index) in instruction"
            :key="`instruction-${index}`"
            :text="text"
          />
        </div>

        <ButtonElement
          class="runner-start__button"
          text="ПОЕХАЛИ!"
          @click="handleStartButtonClick"
        />
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.runner-start {
  &__main {
    display: flex;
    flex-direction: column;
    background: url('@/assets/images/runner/bg-start.png') top;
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

  &__button {
    margin-top: auto;
  }
}
</style>

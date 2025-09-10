import { nextTick } from 'vue';
import { createRouter, createWebHistory } from 'vue-router';

import HomeView from '../views/MenuView.vue';
import WelcomeView from '../views/WelcomeView.vue';
import ResultView from '../views/ResultView.vue';
import WordleGameView from '../views/Wordle/WordleGameView.vue';
import WordleStartView from '../views/Wordle/WordleStartView.vue';
import MelodyGameView from '../views/Melody/MelodyGameView.vue';
import MelodyStartView from '../views/Melody/MelodyStartView.vue';
import PairsGameView from '../views/Pairs/PairsGameView.vue';
import PairsStartView from '../views/Pairs/PairsStartView.vue';
import RunerGameView from '../views/Runner/RunnerGameView.vue';
import RunerStartView from '../views/Runner/RunnerStartView.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'welcome',
      component: WelcomeView,
      meta: {
        title: 'EP - Welcome',
      },
    },
    {
      path: '/menu',
      name: 'menu',
      component: HomeView,
      meta: {
        title: 'EP - Menu',
      },
    },
    {
      path: '/result',
      name: 'result',
      component: ResultView,
      meta: {
        title: 'EP - Result',
      },
    },
    {
      path: '/wordle',
      name: 'wordleStart',
      component: WordleStartView,
      meta: {
        title: 'EP - Wordle',
      },
    },
    {
      path: '/wordle/game',
      name: 'wordleGame',
      component: WordleGameView,
      meta: {
        title: 'EP - Wordle',
      },
    },
    {
      path: '/pairs',
      name: 'pairsStart',
      component: PairsStartView,
      meta: {
        title: 'EP - Pairs',
      },
    },
    {
      path: '/pairs/game',
      name: 'pairsGame',
      component: PairsGameView,
      meta: {
        title: 'EP - Pairs',
      },
    },
    {
      path: '/melody',
      name: 'melodyStart',
      component: MelodyStartView,
      meta: {
        title: 'EP - Melody',
      },
    },
    {
      path: '/melody/game',
      name: 'melodyGame',
      component: MelodyGameView,
      meta: {
        title: 'EP - Melody',
      },
    },
    {
      path: '/runner',
      name: 'runnerStart',
      component: RunerStartView,
      meta: {
        title: 'EP - Runner',
      },
    },
    {
      path: '/runner/game',
      name: 'runnerGame',
      component: RunerGameView,
      meta: {
        title: 'EP - Runner',
      },
    },
  ],
});

router.afterEach(async to => {
  const app = document.getElementById('app');

  if (app) {
    app.scrollTop = 0;
  }

  if (!to.name) {
    return;
  }

  // @ts-expect-error TS не видит ym
  ym(99025069, 'hit', to.fullPath);

  let pageTitle = '';

  if (to.meta?.title && typeof to.meta.title === 'string') {
    pageTitle = to.meta.title;
  }

  await nextTick(() => {
    document.title = `${pageTitle}`;
  });
});

export default router;

import '../scss/main.scss';

import './bootstrap';
import './scroll';
import './routing';
import './blocks/swiper';
import './blocks/welcomeScreen';
import './blocks/menu';
import './blocks/worldMenu';
import './blocks/region';
import './blocks/rawHtml';
import './blocks/map';
import './blocks/wrapWords';

document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => document.querySelector('.loading').remove(), 200);
});

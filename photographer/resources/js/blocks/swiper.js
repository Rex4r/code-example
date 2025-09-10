import Swiper from 'swiper';
import {
  Autoplay,
  EffectCreative,
  Pagination,
} from 'swiper/modules';

let mainSwiper = null;

function updateSlideCounter(swiperInstance) {
  const total = document.querySelector('.swiper-main__total-slides');

  if (!total) {
    return;
  }

  const slideCount = swiperInstance.slides?.length ?? 0;

  total.textContent = ("0" + slideCount).slice(-2);
}

function updateSlideInfo(swiperInstance) {
  const currentSlide = swiperInstance?.visibleSlides?.[0];

  if (!currentSlide) {
    return;
  }

  const currentImage = currentSlide.querySelector('.swiper-main__image');
  const newIndex = Number(currentSlide.dataset.swiperSlideIndex);
  const newTitle = currentImage.dataset.title;

  updateSlideNumber(newIndex);
  updateSlideTitle(newTitle);
}

function updateSlideNumber(newIndex) {
  const slideNumberWrapper = document.querySelector('.swiper-main__number-wrapper');
  const slideNumberNew = document.querySelector('.swiper-main__slide-number_new');
  const slideNumberCurrent = document.querySelector('.swiper-main__slide-number_current');

  if (!slideNumberNew || !slideNumberWrapper) {
    return;
  }

  slideNumberNew.textContent = ("0" + (newIndex + 1)).slice(-2);
  slideNumberWrapper.classList.add('animate');

  setTimeout(() => {
    if (!slideNumberCurrent || !slideNumberWrapper) {
      return;
    }

    slideNumberCurrent.textContent = slideNumberNew.textContent;
    slideNumberWrapper.classList.remove('animate');
  }, 1200);
}

function updateSlideTitle(newTitle) {
  const slideTitleWrapper = document.querySelector('.swiper-main__title-wrapper');
  const slideTitleNew = document.querySelector('.swiper-main__slide-title_new');
  const slideTitleCurrent = document.querySelector('.swiper-main__slide-title_current');

  if (!slideTitleNew || !slideTitleWrapper) {
    return;
  }

  slideTitleNew.textContent = newTitle;
  slideTitleWrapper.classList.add('animate');

  setTimeout(() => {
    if (!slideTitleCurrent || !slideTitleWrapper) {
      return;
    }

    slideTitleCurrent.textContent = slideTitleNew.textContent;
    slideTitleWrapper.classList.remove('animate');
  }, 1200);
}

const options = {
  loop: true,
  speed: 1200,
  spaceBetween: 5,

  centeredSlides: true,
  slidesPerView: 1,

  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },

  effect: "creative",
  creativeEffect: {
    prev: {
      shadow: true,
      translate: [0, "-100%", -100],
    },
    next: {
      shadow: true,
      translate: [0, "100%", -100],
    },
  },

  on: {
    init: function () {
      updateSlideCounter(this);
    },
    slideChange: function () {
      updateSlideInfo(this);
    }
  },

  modules: [
    Autoplay,
    EffectCreative,
    Pagination,
  ],
};

function initSlider() {
  if (mainSwiper !== null) {
    mainSwiper.destroy();
  }

  mainSwiper = new Swiper('.swiper-main', options);

  document.addEventListener('welcomeStart', function () {
    mainSwiper.autoplay.pause();
  });

  document.addEventListener('welcomeComplete', function () {
    mainSwiper.autoplay.resume();
  });
}

document.addEventListener('DOMContentLoaded', initSlider);
document.addEventListener('pageChange', initSlider);
document.addEventListener('beforePageTransition', () => {
  if (mainSwiper !== null) {
    mainSwiper.autoplay.stop();
  }
});

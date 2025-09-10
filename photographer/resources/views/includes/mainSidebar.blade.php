<div class="main-sidebar w-full h-full flex flex-col justify-between items-center">
  <div
    class="main-sidebar__slider-panel w-full flex justify-between items-start order-1 lg:items-end lg:order-2 lg:mt-auto"
  >
    <div class="swiper-main__title">
      <div class="swiper-main__title-wrapper h1">
        <div
          class="page__animation"
          data-leaving="half-slide-to-element-top"
          data-entering="half-slide-from-element-top"
        >
          <h1
            class="swiper-main__slide-title swiper-main__slide-title_current link_active link_no-hover page__animation"
            data-leaving="half-slide-to-element-top"
            data-entering="half-slide-from-element-top"
          ></h1>
          <span
            class="swiper-main__slide-title swiper-main__slide-title_new link_active link_no-hover page__hide-during-animation"></span>
        </div>
      </div>
    </div>

    <div class="swiper-main__pagination link link_no-hover">
      <div
        class="swiper-main__pagination-wrapper page__animation"
        data-leaving="half-slide-to-element-top"
        data-entering="half-slide-from-element-top"
      >
        <div class="swiper-main__number-wrapper">
          <span class="swiper-main__slide-number swiper-main__slide-number_current link_active link_no-hover"></span>
          <span class="swiper-main__slide-number swiper-main__slide-number_new link_active link_no-hover page__hide-during-animation"></span>
        </div>
        <span class="swiper-main__slide-separator"> — </span>
        <span class="swiper-main__total-slides"></span>
      </div>
    </div>
  </div>

  <div
    class="main-sidebar__title w-full flex justify-between items-end order-2 lg:flex-col lg:items-center lg:order-1 lg:mt-auto"
  >
    <h2 class="h2">
      <span
        class="page__animation"
        data-leaving="half-slide-to-element-top"
        data-entering="half-slide-from-element-top"
      >
        Aleksandr
      </span>
      <span
        class="page__animation"
        data-leaving="half-slide-to-element-bottom"
        data-entering="half-slide-from-element-bottom"
      >
        Gerasimov
      </span>
    </h2>

    <a
      href="mailto:info@powerofterritory.ru"
      class="main-sidebar__subtitle link page__animation"
      data-leaving="half-fade-out"
      data-entering="half-fade-in"
    >
      info@powerofterritory.ru
    </a>
  </div>

  @include('includes.worldMenu')
</div>

@extends('layouts.app')

@section('metaTitle', $metaTitle)

@section('container')
  <div class="page page__home">
    <div
      class="main-grid"
    >
      <div class="main-grid__header">
        @include('includes.header')
      </div>

      <aside class="main-grid__sidebar">
        @include('includes.mainSidebar')
      </aside>

      <main
        class="main-grid__content page__animation"
        data-leaving="full-slide-to-page-top"
        data-entering="full-slide-from-page-bottom"
      >
        @include('includes.welcomeScreen')

        <div class="swiper-main">
          <div class="swiper-wrapper">
            @foreach($slides as $slide)
              <div class="swiper-slide">
                <div class="swiper-main__image-container">
                  <img
                    src="{{ $slide['src'] }}"
                    class="swiper-main__image"
                    alt="{{ $slide['alt'] }}"
                    data-title="{{ $slide['title'] }}"
                    loading="lazy"
                  >
                </div>
              </div>
            @endforeach
          </div>
        </div>

        <div class="content-description content-description_to-top text text_color_white">
          {!! $description !!}
        </div>
      </main>
    </div>
  </div>
@endsection

@extends('layouts.app')

@section('metaTitle', $metaTitle)

@section('container')
  <div class="page page__world">
    <div
      class="main-grid"
    >
      <div class="main-grid__header">
        @include('includes.header')
      </div>

      <aside class="main-grid__sidebar">
        @include('includes.worldMenu', ['alwaysVisibleOnDesktop' => true])
      </aside>

      <main
        class="main-grid__content page__animation"
        data-leaving="full-slide-to-page-top"
        data-entering="full-slide-from-page-bottom"
      >
        <div class="region">
          <div class="region__list region__list_loading">
            @foreach($regions as $region)
              <div
                class="region__item"
                data-gallery-name="gallery-{{ $loop->iteration }}"
              >
                <h2 class="region__title h2">{{ $region['title'] }}</h2>
                <div class="region__photo-list">
                  @foreach($region['photos'] as $photo)
                    <a
                      class="region__photo-item"
                      href="{{ $photo['src'] }}"
                      data-fancybox="gallery-{{ $loop->parent->iteration }}"
                    >
                      <img
                        src="{{ $photo['srcThumbnail'] }}"
                        alt="{{ $photo['alt'] }}"
                        class="region__photo-image"
                        loading="lazy"
                      />
                    </a>
                  @endforeach
                </div>
              </div>
            @endforeach
          </div>
        </div>

        <div class="content-description text text_color_black">
          {!! $description !!}
        </div>
      </main>
    </div>
  </div>
@endsection

@extends('layouts.app')

@section('metaTitle', $metaTitle)

@section('container')
  <div class="page page__bio">
    <div
      class="bio-grid"
    >
      <div class="bio-grid__header">
        @include('includes.header')
      </div>

      <aside class="bio-grid__sidebar">
        @include('includes.worldMenu')

        <h1 class="h1 bio__title js-wrap-words">
          <span class="text_color_gray">
            My name is Aleksandr Gerasimov —
          </span>
          I’m a professional traveler & photographer
        </h1>
      </aside>

      <main
        class="bio-grid__content page__animation"
        data-leaving="full-slide-to-page-top-2"
        data-entering="full-slide-from-page-bottom"
      >
        <div class="content">
          <div class="raw-html text text_color_black">
            {!! $content !!}
          </div>

          <div
            class="bio__contact page__animation"
            data-leaving="full-slide-to-page-top-2"
            data-entering="full-slide-from-page-bottom"
          >
            <div class="bio__contact-item">
              <div class="bio__contact-name text">inst</div>
              <a
                href="https://www.instagram.com/gerasimov_sasha/"
                class="bio__contact-link link"
                target="_blank"
              >
                gerasimov_sasha
              </a>
            </div>
            <div class="bio__contact-item">
              <div class="bio__contact-name text">mail</div>
              <a
                href="mailto:info@powerofterritory.ru"
                class="bio__contact-link link"
                target="_blank"
              >
                info@powerofterritory.ru
              </a>
            </div>
          </div>
        </div>
      </main>

      <div
        class="bio-grid__map page__animation"
        data-leaving="full-slide-to-page-top-2"
        data-entering="full-slide-from-page-bottom"
      >
        <div class="bio__map">
          <img
            src="/images/world-map.svg"
            alt="World map"
            class="bio__map-image bio__map-image_placeholder"
          />

          <div class="bio__map-modal">
            <img
              src="/images/world-map.svg"
              alt="World map"
              class="bio__map-image"
            />
            <div class="bio__map-point-list">
              @foreach($mapPoints as $point)
                <div
                  class="bio__map-point-item bio__map-point-item_{{ strtolower(str_replace(' ', '-', $point['name'])) }}"
                >
                  <a
                    href="/world/{{ $point['slug'] }}"
                    class="link js-router-link bio__map-point-text"
                  >
                    {{ $point['name'] }}
                  </a>
                </div>
              @endforeach
            </div>
          </div>
        </div>
      </div>

      <div
        class="bio-grid__photo page__animation"
        data-leaving="full-slide-to-page-top-2"
        data-entering="full-slide-from-page-bottom"
      >
        <div class="bio__photo image image_centered">
          <img
            src="{{ $photo }}"
            alt="{{ $photoAlt  }}"
          >
        </div>
      </div>
    </div>
  </div>
@endsection

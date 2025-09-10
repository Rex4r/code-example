@extends('layouts.app')

@section('metaTitle', 'Not Found')

@section('container')
  <div class="page page__404">
    <div
      class="main-grid"
    >
      <div class="main-grid__header">
        @include('includes.header')
      </div>

      <aside class="main-grid__sidebar">
        @include('includes.errorSidebar')
      </aside>

      <main class="main-grid__content">
        <div class="content">
          <div class="image image_centered">
            <img
              src="/images/404.png"
              alt="Not Found"
              loading="lazy"
            >
          </div>

          <div class="content-description content-description_to-top text text_color_white">
            This website is my story — told through what I do best: photography. Enjoy the journey.
          </div>
        </div>
      </main>
    </div>
  </div>
@endsection


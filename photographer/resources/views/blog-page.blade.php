@extends('layouts.app')

@section('metaTitle', $metaTitle)

@section('title', $title)

@section('container')
  <div class="page page__blog">
    <div
      class="blog-layout"
    >
      <div class="blog-layout__header">
        @include('includes.header')
      </div>

      <aside class="blog-layout__sidebar">
        @include('includes.worldMenu')
      </aside>

      <main
        class="blog-layout__content page__animation"
        data-leaving="full-slide-to-element-top"
        data-entering="full-slide-from-page-bottom"
      >
        <div class="content">
          @include('includes.articleList', [
            'articles' => $articles,
            'inline' => false,
          ])
        </div>
      </main>

      <div class="blog-layout__title">
        <h1
          class="h1 page__animation"
          data-leaving="half-slide-to-element-top"
          data-entering="half-slide-from-element-top"
        >
          @yield('title')
        </h1>
      </div>
    </div>
  </div>
@endsection

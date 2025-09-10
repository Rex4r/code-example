@extends('layouts.app')

@section('metaTitle', $metaTitle)

@section('container')
  @php
    $title = $title ?? '';

    $delimiters = [':', '.', ',', '-', '—'];
    $titleGray = '';
    $titleBlack = $title;

    foreach ($delimiters as $delimiter) {
      if (str_contains($title, $delimiter)) {
        $parts = explode($delimiter, $title, 2);
        $titleGray = $parts[0] . $delimiter;
        $titleBlack = $parts[1] ?? '';
        break;
      }
    }
  @endphp

  <div class="page page__article">
    <div
      class="article-layout"
    >
      <div class="article-layout__sidebar">
        <div class="article-layout__header">
          <div class="article__header">
            <div class="article__author">
              <div
                class="text text_color_gray page__animation"
                data-leaving="half-fade-out"
                data-entering="half-fade-in"
              >
                {!! $author !!}
              </div>
            </div>
            <h1 class="h1 article__title js-wrap-words">
              <span class="text_color_gray">{!! $titleGray !!}</span>
              {!! $titleBlack !!}
            </h1>
          </div>
        </div>
      </div>

      <main
        class="article-layout__content page__animation"
        data-leaving="full-slide-to-element-top"
        data-entering="full-slide-from-page-bottom"
      >
        <div class="raw-html raw-html_wrap-images text text_color_black">
          {!! $content !!}
        </div>

        <div class="article__read-more">
          <h2 class="h2">read more...</h2>

          @include('includes.articleList', [
            'articles' => $articles,
            'inline' => true,
          ])
        </div>
      </main>

      <a
        href="/blog"
        class="article-layout__back link js-router-link"
      >
        back
      </a>
    </div>
  </div>
@endsection

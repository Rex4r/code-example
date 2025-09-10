<a
  href="/blog/{{ $article['slug'] }}"
  class="article-preview js-router-link"
>
  <img
    src="{{ $article['preview'] }}"
    alt="{{ $article['title'] }}"
    class="article-preview__image"
  >

  <div class="article-preview__title text">
    {!! $article['title'] !!}
  </div>

  <div class="article-preview__country text text_color_gray">
    {!! $article['subtitle'] !!}
  </div>
</a>

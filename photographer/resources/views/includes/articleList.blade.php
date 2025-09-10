<div class="article-list">
  <div class="article-list__wrapper @if($inline) article-list__wrapper_inline @else article-list__wrapper_grid @endif">
    @foreach($articles as $article)
      @include('includes.articlePreview', [
        'article' => $article,
      ])
    @endforeach
  </div>
</div>

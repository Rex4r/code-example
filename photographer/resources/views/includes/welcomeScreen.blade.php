<div class="welcome-screen">
  <div class="welcome-screen__images welcome-screen__images_transparent">
    <div class="welcome-screen__images-wrapper">
      @foreach($welcomeScreenPhotos as $image)
        <div class="welcome-screen__image-wrapper">
          <img src="{{ $image['src'] }}" class="welcome-screen__image" alt="{{ $image['alt'] }}" loading="lazy">
        </div>
      @endforeach
    </div>
    <div class="welcome-screen__images-blur"></div>
  </div>

  <div class="h2 welcome-screen__title welcome-screen__title_transparent">
    <div class="welcome-screen__title-block welcome-screen__title-block_left welcome-screen__title-block_left_margin">
      Aleksandr
    </div>
    <div class="welcome-screen__title-block welcome-screen__title-block_right welcome-screen__title-block_right_margin">
      Gerasimov
    </div>
  </div>
</div>

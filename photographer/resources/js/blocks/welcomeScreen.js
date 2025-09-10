class WelcomeString {
  welcomeScreen = null;
  title = null;
  images = null;

  constructor() {
    this.welcomeScreen = document.querySelector('.welcome-screen');
    this.title = this.welcomeScreen.querySelector('.welcome-screen__title');
    this.images = this.welcomeScreen.querySelector('.welcome-screen__images');
    this.imagesWrapper = this.welcomeScreen.querySelector('.welcome-screen__images-wrapper');
  }

  #delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  #showWelcome() {
    this.title.classList.remove('welcome-screen__title_transparent');
    this.images.classList.remove('welcome-screen__images_transparent');
  }

  #collapseTitle() {
    const leftTitle = this.title.querySelector('.welcome-screen__title-block_left');
    const rightTitle = this.title.querySelector('.welcome-screen__title-block_right');

    leftTitle.classList.remove('welcome-screen__title-block_left_margin');
    rightTitle.classList.remove('welcome-screen__title-block_right_margin');
  }

  #expandImages() {
    const blur = this.images.querySelector('.welcome-screen__images-blur');

    this.imagesWrapper.classList.add('welcome-screen__images-wrapper_position_diagonal');
    blur.classList.add('welcome-screen__images-blur_no-blur');
  }

  #lineUpImages() {
    this.imagesWrapper.classList.remove('welcome-screen__images-wrapper_position_diagonal');

    requestAnimationFrame(() => {
      this.imagesWrapper.classList.add('welcome-screen__images-wrapper_position_line');
    });
  }

  #collapseImages() {
    this.imagesWrapper.classList.remove('welcome-screen__images-wrapper_position_line');

    requestAnimationFrame(() => {
      this.imagesWrapper.classList.add('welcome-screen__images-wrapper_position_collapse');
    });

    this.title.classList.add('welcome-screen__title_fade');
  }

  #zoomInImage() {
    const image = this.images.querySelector('.welcome-screen__image-wrapper:last-child');

    image?.classList.add('welcome-screen__image-wrapper_full');
  }

  #showText() {
    this.welcomeScreen.classList.add('welcome-screen_opacity');
  }

  hideWelcome() {
    this.welcomeScreen.classList.add('hidden');

    localStorage.setItem('isFirstVisit', '0');
  }

  async runAnimation() {
    document.dispatchEvent(
      new Event('welcomeStart'),
    );

    await this.#delay(600);

    this.#showWelcome();
    await this.#delay(1200);

    this.#collapseTitle();
    await this.#delay(600);

    this.#expandImages();
    await this.#delay(1500);

    this.#lineUpImages();
    await this.#delay(1500);

    this.#collapseImages();
    await this.#delay(1500);

    this.#zoomInImage();
    await this.#delay(1600);

    this.#showText();
    await this.#delay(600);

    this.hideWelcome();

    document.dispatchEvent(
      new Event('welcomeComplete'),
    );
  }
}

let welcomeScreen = null;

function initWS() {
  if (!document.querySelector('.welcome-screen')) {
    return;
  }

  welcomeScreen = new WelcomeString();

  welcomeScreen.runAnimation();
}
function hideWS() {
  if (!document.querySelector('.welcome-screen')) {
    return;
  }

  if (!welcomeScreen) {
    welcomeScreen = new WelcomeString();

    welcomeScreen.hideWelcome();
  }
}

document.addEventListener("DOMContentLoaded", initWS);
document.addEventListener('beforePageTransition', hideWS);

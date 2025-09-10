class CustomRouting {
  preloadPages = {};
  links = [];
  currentPage = null;
  newPage = null;

  #parsePageElement(html) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    const page = doc.querySelector('.page');

    return {
      title: doc.title,
      element: page,
    }
  }

  async #loadPage(url) {
    const response = await axios(url);

    return this.#parsePageElement(response.data);
  }

  async #preloadPage(url) {
    if (!this.preloadPages[url]) {
      this.preloadPages[url] = await this.#loadPage(url);
    }
  }

  #updateLinks() {
    this.links = document.querySelectorAll('.js-router-link');
  }

  #initCurrentPage() {
    this.currentPage = {
      title: document.title,
      element: document.querySelector('.page__current'),
    };

    this.preloadPages[window.location.href] = this.currentPage;
  }

  #changePage(href) {
    window.scrollTo(0, 0);
    history.pushState({}, '', href);

    setTimeout(() => {
      document.dispatchEvent(
        new Event('pageChange'),
      );
    }, 100);
  }

  #renderNewPage() {
    document.title = this.newPage.title;
    this.newPage.element.classList.add('page__entering');
    document.body.appendChild(this.newPage.element);
    this.updateListeners();

    document.dispatchEvent(
      new Event('beforePageTransition'),
    );
  }

  async #startAnimate(href) {
    const menuItemWorld = this.currentPage.element.querySelector('.js-show-world-menu');

    menuItemWorld?.classList.remove('link_active');

    const worldMenu = this.currentPage.element.querySelector('.world-menu');
    let isWorldMenuAlwaysVisibleOnDesktop = false;

    if (worldMenu) {
      worldMenu.classList.remove('world-menu_active');

      isWorldMenuAlwaysVisibleOnDesktop = worldMenu.classList.contains('world-menu_always-visible-on-desktop');
      if (isWorldMenuAlwaysVisibleOnDesktop) {
        worldMenu.classList.remove('world-menu_always-visible-on-desktop');
      }
    }

    this.currentPage.element.classList.remove('page__current');
    this.currentPage.element.classList.add('page__leaving');


    setTimeout(() => {
      this.newPage.element.classList.add('page__entering_2');
    }, 600);

    setTimeout(() => {
      this.currentPage.element.classList.remove('page__leaving');
      this.currentPage.element.remove();
      if (worldMenu && isWorldMenuAlwaysVisibleOnDesktop) {
        worldMenu.classList.add('world-menu_always-visible-on-desktop');
      }

      this.newPage.element.classList.remove('page__entering', 'page__entering_2');
      this.newPage.element.classList.add('page__current');

      this.currentPage = this.newPage;
      this.newPage = null;

      this.#changePage(href);
    }, 1200);
  }

  #handlerLinkMouseEnter = (event) => {
    const link = event.target.closest('a');
    this.#preloadPage(link.href);
  }

  #handlerLinkClick = async (event) => {
    const link = event.target.closest('a');

    if (!link.href || link.href.includes('#') || link.href === window.location.href) {
      return;
    }

    event.preventDefault();

    if (!this.preloadPages[link.href]) {
      this.newPage = await this.#loadPage(link.href);
      this.preloadPages[link.href] = this.newPage;
    } else {
      this.newPage = this.preloadPages[link.href];
    }

    this.#renderNewPage();

    this.#startAnimate(link.href);
  };

  init() {
    document.querySelector('.page').classList.add('page__current');

    this.#initCurrentPage();
    this.updateListeners();
  }

  updateListeners() {
    this.links.forEach(link => {
      link.removeEventListener('click', this.#handlerLinkClick);
      link.removeEventListener('mouseenter', this.#handlerLinkMouseEnter);
    });

    this.#updateLinks();

    this.links.forEach(link => {
      link.addEventListener('click', this.#handlerLinkClick);
      link.addEventListener('mouseenter', this.#handlerLinkMouseEnter);
    });
  }
}

function isSearchBot() {
  return /bot|googlebot|crawler|spider|robot|crawling|curl|wget|python|phantomjs/i.test(navigator.userAgent);
}

document.addEventListener('DOMContentLoaded', () => {
  if (isSearchBot()) {
    return;
  }

  const customRouting = new CustomRouting();

  customRouting.init();

  document.addEventListener('pageChange', () => {
    customRouting.updateListeners();
  });
});

const initMenu = () => {
  const header = document.querySelector('.header');

  if (!header) {
    return;
  }

  const worldLink = header.querySelector('.js-show-world-menu');
  const links = header.querySelectorAll('a.link');

  if (!links) {
    return;
  }

  const currentPath = window.location.pathname;
  const isWorldPage = currentPath.includes('/world/');

  if (isWorldPage) {
    worldLink.classList.add('link_active');
  }

  links.forEach(item => {
    const isCurrentPage = item.getAttribute('href') === currentPath;

    item.classList.toggle('link_active', isCurrentPage);
    item.classList.toggle('link_no-hover', isCurrentPage);
  });
};

document.addEventListener('DOMContentLoaded', initMenu);
document.addEventListener('pageChange', initMenu);

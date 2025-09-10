function handleMenuClick() {
  const menu = document.querySelector('.js-show-world-menu');
  const worldMenu = document.querySelector('.world-menu');

  menu.classList.toggle('link_active');
  worldMenu.classList.toggle('world-menu_active')
}

function initMenu() {
  const menu = document.querySelector('.js-show-world-menu');
  const worldMenu = document.querySelector('.world-menu');

  if (!menu) {
    return;
  }

  const itemList = worldMenu.querySelectorAll('.world-menu__country-item');

  const currentPath = window.location.pathname;
  const isWorldPage = currentPath.includes('/world/');

  itemList.forEach(item => {
    const isCurrentPage = item.getAttribute('href') === currentPath;

    item.classList.toggle('link_active', isCurrentPage || !isWorldPage);
    item.classList.toggle('link_no-hover', isCurrentPage);
  });

  menu.removeEventListener('click', handleMenuClick);
  menu.addEventListener('click', handleMenuClick);

  setTimeout(() => {
    worldMenu.classList.remove('world-menu__no-transition');
  }, 200);
}

document.addEventListener('DOMContentLoaded', initMenu);
document.addEventListener('pageChange', initMenu);

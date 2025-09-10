const initMap = () => {
  const map = document.querySelector('.bio__map');

  if (!map) {
    return;
  }

  const content = document.querySelector('.bio-grid__content');

  map.addEventListener('mouseenter', () => {
    if (window.innerWidth < 1280) {
      return;
    }

    content.classList.add('bio-grid__content_hidden');
    map.classList.add('bio__map_expand');
  });

  map.addEventListener('mouseleave', () => {
    content.classList.remove('bio-grid__content_hidden');
    map.classList.remove('bio__map_expand');
  });

  document.removeEventListener('pageChange', initMap);
};

document.addEventListener('DOMContentLoaded', initMap);
document.addEventListener('pageChange', initMap);

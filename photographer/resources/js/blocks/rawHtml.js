function wrapImageGroup(group) {
  if (group.length === 0) return;

  const wrapperDiv = document.createElement('div');
  wrapperDiv.className = 'raw-html__image';

  if (group.length > 1) {
    wrapperDiv.classList.add('raw-html__image_multiple');
  }

  group[0].parentNode.insertBefore(wrapperDiv, group[0]);

  group.forEach(img => wrapperDiv.appendChild(img));
}

const initRaw = function() {
  const rawHtmlBlock = document.querySelector('.raw-html_wrap-images');

  if (!rawHtmlBlock || rawHtmlBlock.querySelectorAll('.raw-html__image').length > 0) {
    return;
  }

  const images = rawHtmlBlock.querySelectorAll('img');
  if (images.length === 0) return;

  let currentImageGroup = [];

  Array.from(images).forEach((img, index) => {
    const prevImg = images[index - 1];

    if (prevImg && img.previousElementSibling !== prevImg) {
      wrapImageGroup(currentImageGroup);
      currentImageGroup = [];
    }

    currentImageGroup.push(img);

    if (index === images.length - 1) {
      wrapImageGroup(currentImageGroup);
    }
  });
};

document.addEventListener('DOMContentLoaded', initRaw);
document.addEventListener('beforePageTransition', initRaw);

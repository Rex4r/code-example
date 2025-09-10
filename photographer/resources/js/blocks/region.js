import {Fancybox} from "@fancyapps/ui";
import "@fancyapps/ui/dist/fancybox/fancybox.css";

function initFancyboxGallery(name) {
  Fancybox.bind(`[data-fancybox="${name}"]`, {
    Carousel: {
      Thumbs: false,
      Toolbar: {
        display: {
          left: [],
          middle: [],
          right: ["close"],
        },
      },
    },
  });
}

const MIN_MARGIN_TOP = 200;

function updateRegionListMarginTop(regionList) {
  if (regionList.dataset.marginSet === '1') {
    return;
  }

  const regionItems = regionList.querySelectorAll('.region__item');

  if (regionItems.length === 0) {
    return;
  }

  let marginTop = window.innerHeight - regionItems[0].getBoundingClientRect().height;

  if (regionItems.length > 0) {
      marginTop -= 225;
  }

  marginTop = Math.max(marginTop, MIN_MARGIN_TOP);

  const contentDescription = document.querySelector('.content-description');
  const contentDescriptionHeight = contentDescription?.getBoundingClientRect().height ?? 0;

  regionList.style.marginTop = `${Math.max(contentDescriptionHeight, marginTop)}px`;
  regionList.dataset.marginSet = '1';
}

const initRegion = () => {
  const regions = document.querySelectorAll('.region');

  if (regions.length === 0) {
    return;
  }

  regions.forEach((region) => {
    const regionList = region.querySelector('.region__list');
    const regionItems = regionList.querySelectorAll('.region__item');

    regionItems.forEach((item) => {
      const galleryName = item.dataset.galleryName;

      initFancyboxGallery(galleryName);
    });

    updateRegionListMarginTop(regionList);

    regionList.classList.remove('region__list_loading');
  });
};

document.addEventListener('DOMContentLoaded', initRegion);
document.addEventListener('beforePageTransition', initRegion);



import './style.css';

import Swiper from 'swiper';
import { Navigation, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';

const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=600&q=80',
    alt: 'Flower',
  },
  {
    src: 'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=600&q=80',
    alt: 'White flower',
  },
  {
    src: 'https://images.unsplash.com/photo-1518709779341-56cf4535e94b?auto=format&fit=crop&w=600&q=80',
    alt: 'Pink roses',
  },
  {
    src: 'https://images.unsplash.com/photo-1468327768560-75b778cbb551?auto=format&fit=crop&w=600&q=80',
    alt: 'Tulips',
  },
  {
    src: 'https://images.unsplash.com/photo-1460039230329-eb070fc6c77c?auto=format&fit=crop&w=600&q=80',
    alt: 'Flower detail',
  },
];

const wrapper = document.querySelector('#gallerySwiperWrapper');

if (wrapper) {
  wrapper.innerHTML = galleryImages
    .map(
      (image) => `
        <div class="swiper-slide !h-[340px] overflow-hidden rounded-[22px]">
          <img 
            class="block size-full object-cover"
            src="${image.src}" 
            alt="${image.alt}" 
          />
        </div>
      `
    )
    .join('');

  new Swiper('.mySwiper', {
    modules: [Navigation, Autoplay],
    loop: true,
    slidesPerView: 1.2,
    spaceBetween: 24,

    autoplay: {
      delay: 2500,
      disableOnInteraction: false,
    },

    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },

    breakpoints: {
      640: {
        slidesPerView: 2.2,
      },
      1024: {
        slidesPerView: 4.2,
      },
    },
  });
}
'use strict';

const API_URL = 'https://dog.ceo/api/breeds/image/random/20';

const loadBtn = document.getElementById('loadBtn');
const loader = document.getElementById('loader');
const photoGrid = document.getElementById('photoGrid');
const errorMessage = document.getElementById('errorMessage');

const showLoader = () => {
  loader.classList.add('gallery__loader--visible');
  loadBtn.classList.add('gallery__btn--loading');
  loadBtn.disabled = true;
};

const hideLoader = () => {
  loader.classList.remove('gallery__loader--visible');
  loadBtn.classList.remove('gallery__btn--loading');
  loadBtn.disabled = false;
};

const showError = (message) => {
  errorMessage.textContent = message;
  errorMessage.classList.add('gallery__error--visible');
};

const hideError = () => {
  errorMessage.textContent = '';
  errorMessage.classList.remove('gallery__error--visible');
};

const createPhotoCard = (imageUrl, index) => {
  const item = document.createElement('div');
  item.classList.add('gallery__item');

  const img = document.createElement('img');
  img.classList.add('gallery__img');
  img.src = imageUrl;
  img.alt = `Фото собаки ${index + 1}`;
  img.loading = 'lazy';

  item.appendChild(img);
  return item;
};

const renderPhotos = (imageUrls) => {
  photoGrid.innerHTML = '';
  const fragment = document.createDocumentFragment();

  imageUrls.forEach((url, index) => {
    const card = createPhotoCard(url, index);
    fragment.appendChild(card);
  });

  photoGrid.appendChild(fragment);
};

const fetchPhotos = async () => {
  hideError();
  showLoader();

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`Ошибка сервера: ${response.status}`);
    }

    const data = await response.json();

    if (data.status !== 'success') {
      throw new Error('Некорректный ответ от сервера');
    }

    renderPhotos(data.message);
    loadBtn.textContent = 'Обновить фотографии';
  } catch (error) {
    showError(`Не удалось загрузить фотографии. ${error.message}`);
  } finally {
    hideLoader();
  }
};

loadBtn.addEventListener('click', (event) => {
  event.preventDefault();
  fetchPhotos();
});

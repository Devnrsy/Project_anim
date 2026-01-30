const animeList = document.getElementById('anime-list');
const loadingText = document.getElementById('loading');

export const showLoading = (status) => {
  loadingText.classList.toggle('hidden', !status);
};

export const renderAnimeList = (dataAnime) => {
  animeList.innerHTML = '';

  if (!dataAnime || dataAnime.length === 0) {
    animeList.innerHTML = '<p> Anime ini tidak ditemukan </p>';
    return;
  }

  dataAnime.forEach((anime) => {
    const sinopsisPendek = anime.synopsis
      ? anime.synopsis.substring(0, 100) + '...'
      : 'Sinopsis tidak tersedia.';

    const card = document.createElement('div');
    card.className = 'anime-card';

    card.innerHTML = `
      <img src="${anime.images.jpg.image_url}" alt="${anime.title}">
      <div class="content">
        <h3>${anime.title}</h3>
        <small> ${anime.score ?? 'N/A'}</small>
        <p>${sinopsisPendek}</p>
      </div>
    `;

    card.addEventListener('click', () => {
      window.open(anime.url, '_blank');
    });

    animeList.appendChild(card);
  });
};

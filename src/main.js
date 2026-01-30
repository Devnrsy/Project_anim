import { searchAnime } from './api.js';
import { renderAnimeList, showLoading } from './ui.js';

const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');

searchForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const keyword = searchInput.value.trim();
  if (!keyword) return;

  showLoading(true);

  try {
    const result = await searchAnime(keyword);
    console.log(result);

    renderAnimeList(result);
  } catch (error) {
    console.error('Gagal mengambil data anime:', error);
  } finally {
    showLoading(false);
  }
});

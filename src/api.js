export const searchAnime = async (keyword) => {
  const url = `https://api.jikan.moe/v4/anime?q=${keyword}&limit=9`;

  const response = await fetch(url);
  const result = await response.json();

  return result.data;
};

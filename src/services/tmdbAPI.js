import axios from 'axios';

const API_KEY = '4f1cd38b6d91fe7c76b25680d17beafe'; // ⚠️ CHANGE THIS: Get from https://www.themoviedb.org/settings/api
const BASE_URL = 'https://api.themoviedb.org/3';

const tmdbAPI = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
    language: 'en-US'
  }
});

const COLLECTION_IDS = [
  10, // Star Wars Collection
 173710,  // The Avengers Collection (4 movies)
  131296,  // Harry Potter Collection (8 movies)
  295,     // Pirates of the Caribbean Collection (5 movies)
  264,     // The Dark Knight Collection (3 movies)
  86066,   // Fast & Furious Collection (10 movies)
  125574,  // James Bond Collection (27 movies)
  528,     // Spider-Man Collection (8 movies)
  422837,  // X-Men Collection (13 movies)
  435259,  // Transformers Collection (6 movies)
  1241,    // Star Trek Collection (13 movies)
  119,     // Lord of the Rings Collection (6 movies)
  121938,  // The Hunger Games Collection (4 movies)
  328,     // Jurassic Park Collection (6 movies)
  9485,    // The Matrix Collection (4 movies)
  137697,  // The Conjuring Universe (8 movies)
  435,     // Mission: Impossible Collection (7 movies)
  176371,  // DC Extended Universe (11 movies)
  43074,   // Shrek Collection (5 movies)
  422834   // Despicable Me Collection (4 movies)
];

export const getCollectionDetails = async (collectionId) => {
  try {
    const response = await tmdbAPI.get(`/collection/${collectionId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching collection:', error);
    return null;
  }
};

export const getMultipleCollections = async () => {
  const promises = COLLECTION_IDS.map(id => getCollectionDetails(id));
  const collections = await Promise.all(promises);
  return collections.filter(collection => collection !== null);
};

export const getImageUrl = (path, size = 'w500') => {
  return path ? `https://image.tmdb.org/t/p/${size}${path}` : 'https://via.placeholder.com/500x750?text=No+Image';
};

export default tmdbAPI;
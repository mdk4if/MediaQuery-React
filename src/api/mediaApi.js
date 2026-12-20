import axios from 'axios'

const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_KEY
const PIXABAY_KEY = import.meta.env.VITE_PIXABAY_KEY
const GIPHY_KEY = import.meta.env.VITE_GIPHY_KEY

export const fetchUnsplash = async (searchQuery,page=1,perPage=20) => {
    const response = await axios.get("https://api.unsplash.com/search/photos",{
        params:{
            query:searchQuery,
            page:page,
            per_page:perPage},
        headers:{Authorization:`Client-ID ${UNSPLASH_KEY}`}
    })
   return response.data    
}


export const fetchVideos = async (searchQuery, page = 1, perPage = 20) => {
  const response = await axios.get("https://pixabay.com/api/videos/", {
    params: {
      key: PIXABAY_KEY,
      q: searchQuery,
      page: page,
      per_page: perPage,
    },
  });
  return response.data;
};

export const fetchGifs = async (searchQuery, page = 1, perPage = 20) => {
  const offset = (page - 1) * perPage; 

  const response = await axios.get("https://api.giphy.com/v1/gifs/search", {
    params: {
      api_key: GIPHY_KEY,
      q: searchQuery,
      limit: perPage,
      offset: offset,
      rating: "g",        // optional: "g" | "pg" | "pg-13" | "r"
      lang: "en",
    },
  });

  return response.data;
};
import axios from "axios";

const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_KEY;
const PEXELS_KEY = import.meta.env.VITE_PEXELS_KEY;

const unsplash = axios.create({
  baseURL: "https://api.unsplash.com",
  timeout: 10000,
  headers: {
    Authorization: `Client-ID ${UNSPLASH_KEY}`,
  },
});

const pexels = axios.create({
  baseURL: "https://api.pexels.com",
  timeout: 10000,
  headers: {
    Authorization: PEXELS_KEY,
  },
});

export async function fetchPhoto(query, page = 1, perPage = 20) {
  try {
    if (!query.trim()) return null;

    if (!UNSPLASH_KEY) {
      throw new Error("Unsplash API Key Missing");
    }

    const { data } = await unsplash.get("/search/photos", {
      params: {
        query,
        page,
        per_page: perPage,
      },
    });

    return data;
  } catch (error) {
    console.error("Unsplash Error:", error.response?.data || error.message);
    return {
      results: [],
      total: 0,
      total_pages: 0,
    };
  }
}

export async function fetchVideos(query, perPage = 15) {
  try {
    if (!query.trim()) return null;

    if (!PEXELS_KEY) {
      throw new Error("Pexels API Key Missing");
    }

    const { data } = await pexels.get("/videos/search", {
      params: {
        query,
        per_page: perPage,
      },
    });

    return data;
  } catch (error) {
    console.error("Pexels Error:", error.response?.data || error.message);
    return {
      videos: [],
      page: 1,
      total_results: 0,
    };
  }
}

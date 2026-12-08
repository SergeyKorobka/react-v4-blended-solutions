import type { Photo } from "@/types/photo";

const API_KEY = import.meta.env.VITE_PEXELS_API_KEY;

type PhotosResponse = {
  photos: Photo[];
};

export async function getPhotos(query: string): Promise<Photo[]> {
  const params = new URLSearchParams({ query, orientation: "landscape" });
  const res = await fetch(`https://api.pexels.com/v1/search?${params}`, {
    headers: {
      Authorization: API_KEY,
    },
  });

  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }

  const data: PhotosResponse = await res.json();
  return data.photos;
}

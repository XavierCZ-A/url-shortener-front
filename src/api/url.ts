import instance from "./instance";

// 1. types/url.types.ts - Tipos compartidos
export interface IShortenedUrl {
  url: string;
  shortUrl: string;
}

export interface ICreateUrlRequest {
  originalUrl: string;
}

export const createShortenedUrl = async (
  dataUrl: ICreateUrlRequest,
): Promise<IShortenedUrl> => {
  try {
    const { data } = await instance.post("/api/url", dataUrl);

    return data.payload;
  } catch (error) {
    console.error("Error creating shortened URL:", error);
    throw error;
  }
};

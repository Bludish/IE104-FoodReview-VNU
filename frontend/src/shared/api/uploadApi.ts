import { request } from "./http";

export const uploadApi = {
  upload: (file: File) => {
    const body = new FormData();
    body.append("file", file);
    return request<{ url: string }>("/upload?folder=images", {
      method: "POST",
      body,
    });
  },
};

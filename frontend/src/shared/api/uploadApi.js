import { request } from "./http";

export const uploadApi = {
  upload: (file) => {
    const body = new FormData();
    body.append("file", file);
    return request("/upload?folder=images", {
      method: "POST",
      body,
    });
  },
};

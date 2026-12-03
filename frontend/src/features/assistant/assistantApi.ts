import { json, request } from "../../shared/api/http";
import type { ChatResponse } from "./assistantTypes";

export const assistantApi = {
  chat: (message: string, userLat?: number, userLng?: number) =>
    request<ChatResponse>("/chat", {
      method: "POST",
      body: json({ message, userLat, userLng }),
    }),
};

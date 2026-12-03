import { json, request } from "../../shared/api/http";
import type { Paged } from "../../shared/api/apiTypes";
import type { ContactInput, ContactMessage } from "./contactTypes";

export const contactApi = {
  sendContact: (body: ContactInput) =>
    request<{ id: number }>("/contact", { method: "POST", body: json(body) }),
  contactInbox: (page: number, signal?: AbortSignal) =>
    request<Paged<ContactMessage>>(`/contact/inbox?page=${page}`, { signal }),
};

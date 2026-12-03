import { json, request } from "../../shared/api/http";
export const contactApi = {
  sendContact: (body) =>
    request("/contact", { method: "POST", body: json(body) }),
  contactInbox: (page, signal) =>
    request(`/contact/inbox?page=${page}`, { signal }),
};

export type ContactTopic = "suggestion" | "correction" | "feedback";

export interface ContactInput {
  topic: ContactTopic;
  name?: string;
  email?: string;
  placeName?: string;
  message: string;
}

export interface ContactMessage extends ContactInput {
  id: number;
  createdAt: string;
}

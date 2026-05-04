export { sendNotification } from "./notifications.js";
export { summarize } from "./summarizer.js";

export interface Notification {
  id: string;
  recipient: string;
  message: string;
}

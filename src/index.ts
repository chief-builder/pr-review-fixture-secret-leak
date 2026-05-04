export { sendNotification } from "./notifications.js";

export interface Notification {
  id: string;
  recipient: string;
  message: string;
}

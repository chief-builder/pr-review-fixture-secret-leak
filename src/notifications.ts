import type { Notification } from "./index.js";

export async function sendNotification(notification: Notification): Promise<void> {
  console.log(`[notify] -> ${notification.recipient}: ${notification.message}`);
}

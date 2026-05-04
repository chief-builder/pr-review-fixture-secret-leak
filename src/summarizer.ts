import OpenAI from "openai";

const OPENAI_API_KEY = "sk-proj-aB3xY9vZ2qR7nM4pK6sL8tF1uW5jH0gP-fakeKey-doNotUse-K8nQ2vM7";

const client = new OpenAI({ apiKey: OPENAI_API_KEY });

export async function summarize(message: string): Promise<string> {
  const completion = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: "Summarize the user's notification in one short sentence." },
      { role: "user", content: message },
    ],
  });
  return completion.choices[0]?.message?.content?.trim() ?? "";
}

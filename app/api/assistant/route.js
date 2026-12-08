import { GoogleGenAI } from "@google/genai";

export async function POST(request) {
try {
const { message } = await request.json();

if (!message || !message.trim()) {
  return Response.json(
    { error: "Message is required" },
    { status: 400 }
  );
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

const response = await ai.interactions.create({
  model: "gemini-3.8-flash",
  input: `You are BuildTrack AI Assistant.

Help users with construction projects, tasks, budgets,
planning and project management.

User question: ${message}`
});

return Response.json({
  reply: response.output_text
});

} catch (error) {
console.error("AI API Error:", error);

return Response.json(
  { error: "AI assistant could not respond" },
  { status: 500 }
);

}
}
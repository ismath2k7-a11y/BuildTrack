"use client";

import { useState } from "react";

export default function Assistant() {
const [question, setQuestion] = useState("");
const [answer, setAnswer] = useState("");
const [loading, setLoading] = useState(false);

async function askAI() {
if (!question.trim() || loading) return;

setLoading(true);
setAnswer("Thinking...");

try {
  const response = await fetch("/api/assistant", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ message: question })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "AI request failed");
  }

  setAnswer(data.reply);

} catch (error) {
  console.error("AI Error:", error);
  setAnswer("Unable to connect to AI. Please try again.");
} finally {
  setLoading(false);
}

}

return (
<div className="p-8">

  <h1 className="text-3xl font-bold mb-6">
    BuildTrack AI Assistant
  </h1>

  <div className="bg-white p-6 rounded-xl shadow">

    <p className="text-gray-600 mb-5">
      Ask questions about construction projects,
      budgets and project management.
    </p>

    <textarea
      value={question}
      onChange={e => setQuestion(e.target.value)}
      placeholder="Ask your question..."
      className="border p-4 rounded w-full h-32"
    />

    <button
      onClick={askAI}
      disabled={loading}
      className="bg-blue-600 text-white px-6 py-3 rounded mt-4 disabled:opacity-50"
    >
      {loading ? "Thinking..." : "Ask AI"}
    </button>

    {answer && (
      <div className="bg-blue-50 p-5 mt-5 rounded whitespace-pre-wrap">
        {answer}
      </div>
    )}

  </div>

</div>

);
}
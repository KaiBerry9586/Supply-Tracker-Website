"use client";
import { useState, useEffect } from "react";
import { getUserId } from "../_lib/session";
import { fetchAllUserData } from "../_lib/ai-service";

function Chatbot() {
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState(() => {
    return typeof window !== "undefined"
      ? sessionStorage.getItem("chatResponse") || ""
      : "";
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (response) {
      sessionStorage.setItem("chatResponse", response);
    } else {
      sessionStorage.setItem(
        "chatRespone",
        "Hello! How can I assist you with your supplies or account information today?"
      );
    }
  }, [response]);

  const askQuestion = async () => {
    event.preventDefault();
    if (!question.trim()) return;
    setLoading(true);
    setResponse("");

    try {
      const userId = await getUserId();
      await fetchAllUserData(userId);

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, userId }),
      });

      if (!res.ok) {
        const errorData = await res.text();
        throw new Error(`Server error: ${res.status} - ${errorData}`);
      }

      const data = await res.json();
      setResponse(data.answer);
    } catch (error) {
      console.error("Error fetching response:", error);
      setResponse("There was an error processing your request.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-10 p-6 bg-white border border-gray-300 rounded-lg shadow-lg">
      <h2 className="text-2xl font-semibold text-gray-800 text-center mb-4">
        AI Supply Assistant
      </h2>

      <form onSubmit={askQuestion} className="space-y-3">
        <div className="flex flex-col">
          <label htmlFor="chat-input" className="sr-only text-black">
            Ask about your supplies
          </label>
          <div className="flex items-center space-x-3">
            <input
              id="chat-input"
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask about your supplies..."
              className="placeholder-black w-full px-4 py-2 border border-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition duration-200"
              disabled={loading}
            >
              {loading ? "Thinking..." : "Ask"}
            </button>
          </div>
        </div>
      </form>

      {response && (
        <div className="mt-4 p-4 bg-gray-100 border-l-4 border-blue-500 rounded-md">
          <pre className="text-gray-700 whitespace-pre-wrap">{response}</pre>
        </div>
      )}
    </div>
  );
}

export default Chatbot;

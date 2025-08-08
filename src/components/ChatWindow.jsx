import React, { useState, useRef, useEffect } from "react";
import handleSend from "../handleSend";

const getWeatherCondition = (input) => {
  const text = input.toLowerCase();
  if (text.includes("sunny")) return "sunny";
  if (text.includes("rain")) return "rainy";
  if (text.includes("cloud")) return "cloudy";
  if (text.includes("snow")) return "snow";
  return "default";
};

const getBackgroundClass = (condition) => {
  switch (condition) {
    case "sunny":
      return "bg-yellow-100 dark:bg-yellow-200";
    case "rainy":
      return "bg-blue-100 dark:bg-blue-900";
    case "cloudy":
      return "bg-gray-200 dark:bg-gray-800";
    case "snow":
      return "bg-white dark:bg-gray-200";
    default:
      return "bg-white dark:bg-gray-900";
  }
};

const ChatWindow = ({ chat, onSend, onClear }) => {
  const [input, setInput] = useState("");
  const [weatherCondition, setWeatherCondition] = useState("default");
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chat]);

  const handleSendClick = async () => {
    if (!input.trim()) return;
    const condition = getWeatherCondition(input);
    setWeatherCondition(condition);

    const response = await handleSend(input);
    onSend(input, response);
    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSendClick();
  };

  const handleClearClick = () => {
    if (chat?.messages?.length) {
      onClear(chat);
    }
  };

  return (
    <div
      className={`flex flex-col h-full w-full shadow-lg overflow-hidden ${getBackgroundClass(
        weatherCondition
      )}`}
    >
      {/* Header */}
      <div className="px-4 py-3 sm:px-6 bg-gradient-to-r from-blue-400 to-purple-400 text-white text-lg font-semibold flex justify-between items-center">
        Weather Agent - 2020310013
        <button
          onClick={handleClearClick}
          className="text-sm bg-white text-blue-500 rounded px-2 py-1 hover:bg-gray-100"
        >
          Clear Chat
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 sm:space-y-4">
        {chat?.messages?.map((msg, i) => (
          <div
            key={i}
            className={`flex ${
              msg.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`px-4 py-2 rounded-lg max-w-[80%] sm:max-w-[70%] text-sm whitespace-pre-line shadow-md ${
                msg.role === "user"
                  ? "bg-blue-100 dark:bg-blue-800"
                  : "bg-gray-100 dark:bg-gray-700"
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-3 sm:p-4 border-t border-gray-200 flex gap-2 bg-white dark:bg-gray-900">
        <input
          className="flex-1 border rounded-lg px-3 sm:px-4 py-2 text-sm focus:outline-none focus:ring focus:border-blue-300 dark:bg-gray-800 dark:text-white"
          placeholder="Ask about the weather..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button
          onClick={handleSendClick}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 text-sm"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatWindow;

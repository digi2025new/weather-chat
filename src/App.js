import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";

function App() {
  const [conversations, setConversations] = useState([
    { title: "New Chat", messages: [] },
  ]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const addMessageToActiveChat = (input, response) => {
    setConversations((prev) =>
      prev.map((c, i) =>
        i === activeIndex
          ? {
              ...c,
              messages: [
                ...c.messages,
                { role: "user", content: input },
                { role: "agent", content: response },
              ],
            }
          : c
      )
    );
  };

  const handleClearChat = (messages) => {
    if (messages.length > 0) {
      const title = messages[0].content.slice(0, 20) || `Conversation ${conversations.length + 1}`;
      setConversations((prev) => [
        ...prev,
        { title, messages },
      ]);
    }
    // Reset active chat messages
    setConversations((prev) =>
      prev.map((c, i) =>
        i === activeIndex ? { ...c, messages: [] } : c
      )
    );
  };

  const handleSelectHistory = (index) => {
    setActiveIndex(index);
    setSidebarOpen(false);
  };

  const handleNewChat = () => {
    setConversations((prev) => [...prev, { title: "New Chat", messages: [] }]);
    setActiveIndex(conversations.length);
    setSidebarOpen(false);
  };

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
      {/* Sidebar */}
      <Sidebar
        history={conversations}
        onSelect={handleSelectHistory}
        onNewChat={handleNewChat}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      {/* Main chat area */}
      <main className="flex-1 overflow-hidden">
        <ChatWindow
          chat={conversations[activeIndex]}
          onSend={addMessageToActiveChat}
          onClear={handleClearChat}
          toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        />
      </main>
    </div>
  );
}

export default App;

import React from "react";

const Sidebar = ({
  history = [],
  onSelect,
  onNewChat,
  sidebarOpen,
  setSidebarOpen,
}) => {
  return (
    <div
      className={`fixed sm:static top-0 left-0 h-full w-64 bg-gradient-to-b from-indigo-600 to-purple-600 text-white shadow-xl transform ${
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      } sm:translate-x-0 transition-transform duration-300 z-50`}
    >
      {/* Header */}
      <div className="p-4 text-xl font-bold border-b border-white/20 flex justify-between items-center">
        Weather Agent 🌦️
        <button
          className="sm:hidden text-white"
          onClick={() => setSidebarOpen(false)}
        >
          ✖
        </button>
      </div>

      {/* History */}
      <div className="px-4 mt-4 space-y-2 overflow-y-auto h-[calc(100%-140px)]">
        <div className="text-sm font-semibold text-white/70">History</div>
        {history.length === 0 ? (
          <p className="text-xs text-white/50 mt-2">No chats yet.</p>
        ) : (
          history.map((item, index) => (
            <div
              key={index}
              onClick={() => onSelect?.(index)}
              className="cursor-pointer text-sm bg-white/10 hover:bg-white/20 transition rounded px-3 py-2"
            >
              {item.title || `Conversation ${index + 1}`}
            </div>
          ))
        )}
      </div>

      {/* New Chat Button */}
      <div className="p-4 border-t border-white/20">
        <button
          onClick={onNewChat}
          className="w-full bg-white/20 hover:bg-white/30 transition rounded py-2 text-sm font-medium"
        >
          ➕ New Chat
        </button>
      </div>
    </div>
  );
};

export default Sidebar;

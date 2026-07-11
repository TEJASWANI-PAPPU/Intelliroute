
import { useState } from "react";

function ChatBot() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");

  const handleAsk = () => {
    const msg = message.toLowerCase();

    if (msg.includes("rain")) {
      setReply(
        "🌧 Rain expected. Car is recommended."
      );
    } else if (msg.includes("bike")) {
      setReply(
        "🏍 Bike is suitable for short distances."
      );
    } else if (msg.includes("walk")) {
      setReply(
        "🚶 Walking is best for distances below 2 km."
      );
    } else if (msg.includes("train")) {
      setReply(
        "🚆 Train is economical for long trips."
      );
    } else {
      setReply(
        "🤖 I can help with routes, weather, vehicles and travel suggestions."
      );
    }
  };

  return (
    <div
      style={{
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        marginTop: "20px",
      }}
    >
      <h3>🤖 AI Travel Assistant</h3>

      <input
        type="text"
        placeholder="Ask a travel question..."
        value={message}
        onChange={(e) =>
          setMessage(e.target.value)
        }
        style={{
          width: "70%",
          padding: "10px",
        }}
      />

      <button
        onClick={handleAsk}
        style={{
          marginLeft: "10px",
          padding: "10px",
        }}
      >
        Ask
      </button>

      <p style={{ marginTop: "15px" }}>
        {reply}
      </p>
    </div>
  );
}

export default ChatBot;

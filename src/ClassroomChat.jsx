import { useState } from "react";

function ClassroomChat() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "Trainer",
      text: "Welcome to the Classroom Chat! Feel free to ask questions.",
    },
  ]);

  const [input, setInput] = useState("");

  const sendMessage = () => {
    const trimmedMessage = input.trim();

    if (!trimmedMessage) return;

    setMessages([
      ...messages,
      {
        id: Date.now(),
        sender: "You",
        text: trimmedMessage,
      },
    ]);

    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Segoe UI', sans-serif",
      }}
    >
      <div
        style={{
          width: "600px",
          background: "#fff",
          borderRadius: "20px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            background: "#4f46e5",
            color: "white",
            padding: "18px",
            textAlign: "center",
            fontSize: "24px",
            fontWeight: "bold",
          }}
        >
          🎓 Classroom Chat
        </div>

        <div
          style={{
            height: "400px",
            overflowY: "auto",
            padding: "20px",
            background: "#f8fafc",
          }}
        >
          {messages.map((msg) => (
            <div
              key={msg.id}
              style={{
                display: "flex",
                justifyContent:
                  msg.sender === "You"
                    ? "flex-end"
                    : "flex-start",
                marginBottom: "15px",
              }}
            >
              <div
                style={{
                  maxWidth: "75%",
                  padding: "12px 16px",
                  borderRadius: "15px",
                  background:
                    msg.sender === "You"
                      ? "#4f46e5"
                      : "#e2e8f0",
                  color:
                    msg.sender === "You"
                      ? "white"
                      : "#1e293b",
                }}
              >
                <strong>{msg.sender}</strong>
                <br />
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            padding: "15px",
            gap: "10px",
            borderTop: "1px solid #ddd",
          }}
        >
          <input
            type="text"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            style={{
              flex: 1,
              padding: "12px",
              borderRadius: "10px",
              border: "1px solid #ccc",
              fontSize: "15px",
              outline: "none",
            }}
          />

          <button
            onClick={sendMessage}
            style={{
              background: "#4f46e5",
              color: "white",
              border: "none",
              padding: "12px 22px",
              borderRadius: "10px",
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "15px",
            }}
          >
            Send 🚀
          </button>
        </div>
      </div>
    </div>
  );
}

export default ClassroomChat;
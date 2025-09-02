import React, { useState } from "react";

const VoiceControl: React.FC = () => {
  const [listening, setListening] = useState(false);
  const [command, setCommand] = useState("");

  const startListening = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Sorry, your browser does not support Speech Recognition.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.lang = "en-US";
    recognition.interimResults = false;

    recognition.start();
    setListening(true);

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript.toLowerCase();
      setCommand(transcript);
      handleCommand(transcript);
    };

    recognition.onend = () => {
      setListening(false);
    };
  };

  const handleCommand = (cmd: string) => {
    if (cmd.includes("about")) {
      document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
    } else if (cmd.includes("project")) {
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
    } else if (cmd.includes("skill")) {
      document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" });
    } else if (cmd.includes("contact")) {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    } else if (cmd.includes("home") || cmd.includes("hero")) {
      document.getElementById("hero")?.scrollIntoView({ behavior: "smooth" });
    } else {
      alert(`Command not recognized: "${cmd}"`);
    }
  };

  return (
    <div style={{ position: "fixed", bottom: "20px", right: "20px", zIndex: 1000 }}>
      <button
        onClick={startListening}
        style={{
          width: "60px",          // 👈 fixed width
          height: "60px",         // 👈 fixed height
          borderRadius: "50%",    // 👈 perfect circle
          border: "none",
          background: listening ? "#ef4444" : "#10b981", // 🔴 red when recording, 💚 green by default
          color: "#fff",
          cursor: "pointer",
          fontSize: "24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
          transition: "all 0.3s ease"
        }}
        title={listening ? "Listening..." : "Click to Speak"}
      >
        🎤
      </button>
      {command && (
        <p style={{ 
          fontSize: "12px", 
          marginTop: "5px", 
          color: "#333", 
          textAlign: "center" 
        }}>
          Heard: {command}
        </p>
      )}
    </div>
  );
};

export default VoiceControl;
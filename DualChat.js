import React from "react";
import Chat from "./Chat";

function DualChat() {
  return (
    <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
      <div style={{ flex: 1 }}>
        <Chat user="User1" />
      </div>
      <div style={{ flex: 1 }}>
        <Chat user="User2" />
      </div>
    </div>
  );
}

export default DualChat;

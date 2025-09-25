import React, { useState, useEffect, useRef } from "react";
import {
  collection,
  addDoc,
  serverTimestamp,
  query,
  orderBy,
  onSnapshot,
  doc,
  setDoc
} from "firebase/firestore";
import { db } from "./firebase";

function Chat({ user }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [typingUser, setTypingUser] = useState(null);
  const typingTimeout = useRef(null);

  // Load messages in real-time
  useEffect(() => {
    const q = query(collection(db, "messages"), orderBy("timestamp", "asc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setMessages(snapshot.docs.map((doc) => doc.data()));
    });
    return () => unsubscribe();
  }, []);

  // Listen for the other user's typing status
  useEffect(() => {
    const otherUser = user === "User1" ? "User2" : "User1";
    const unsubscribe = onSnapshot(doc(db, "status", otherUser), (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        if (data.isTyping) {
          setTypingUser(otherUser);
        } else {
          setTypingUser(null);
        }
      }
    });
    return () => unsubscribe();
  }, [user]);

  // Update current user's typing status
  const updateTypingStatus = async (typing) => {
    await setDoc(doc(db, "status", user), {
      isTyping: typing,
      timestamp: serverTimestamp(),
    });
  };

  // Handle typing events
  const handleTyping = (e) => {
    setInput(e.target.value);
    updateTypingStatus(true);

    if (typingTimeout.current) clearTimeout(typingTimeout.current);
    typingTimeout.current = setTimeout(() => {
      updateTypingStatus(false);
    }, 2000); // stop typing after 2s
  };

  // Send a message
  const sendMessage = async (e) => {
    e.preventDefault();
    if (input.trim() === "") return;

    await addDoc(collection(db, "messages"), {
      user,
      text: input,
      timestamp: serverTimestamp(),
    });

    setInput("");
    updateTypingStatus(false); // stop typing after send
  };

  return (
    <div style={{ width: "400px", margin: "auto", textAlign: "center" }}>
      <h2>Logged in as {user}</h2>
      <div
        style={{
          border: "1px solid #ccc",
          height: "300px",
          overflowY: "scroll",
          padding: "10px",
          marginBottom: "10px",
        }}
      >
        {messages.map((msg, i) => (
          <div
            key={i}
            style={{
              textAlign: msg.user === user ? "right" : "left",
              margin: "5px 0",
            }}
          >
            <b>{msg.user}:</b> {msg.text}
          </div>
        ))}
        {typingUser && (
          <div style={{ fontStyle: "italic", color: "gray" }}>
            {typingUser} is typing...
          </div>
        )}
      </div>
      <form onSubmit={sendMessage}>
        <input
          value={input}
          onChange={handleTyping}
          placeholder="Type a message..."
          style={{ width: "70%" }}
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}

export default Chat;

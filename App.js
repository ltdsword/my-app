import React, { useState, useEffect } from "react";
import { StyleSheet, Text, TextInput, View, Button, ScrollView } from "react-native";

export default function App() {
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState([]);

  const backendURL = "http://192.168.1.111:3000";

  // Fetch chat history on load
  useEffect(() => {
    fetch(`${backendURL}/api/history`)
      .then((res) => res.json())
      .then((data) => setMessages(data))
      .catch((err) => console.error("Error fetching history:", err));
  }, []);

  // Send prompt to backend
  const sendMessage = () => {
    if (!prompt.trim()) return;

    fetch(`${backendURL}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    })
      .then((res) => res.json())
      .then((data) => {
        setMessages((prev) => [
          ...prev,
          { role: "user", text: prompt },
          { role: "model", text: data.response },
        ]);
        setPrompt("");
      })
      .catch((err) => console.error("Error sending message:", err));
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.chatContainer}>
        {messages.map((msg, idx) => (
          <View
            key={idx}
            style={msg.role === "user" ? styles.userBubble : styles.aiBubble}
          >
            <Text style={styles.msgText}>{msg.text}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={prompt}
          onChangeText={setPrompt}
          placeholder="Type your message..."
        />
        <Button title="Send" onPress={sendMessage} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 40, backgroundColor: "#fff" },
  chatContainer: { flex: 1, paddingHorizontal: 10 },
  userBubble: {
    alignSelf: "flex-end",
    backgroundColor: "#DCF8C6",
    borderRadius: 10,
    padding: 8,
    marginVertical: 4,
    maxWidth: "80%",
  },
  aiBubble: {
    alignSelf: "flex-start",
    backgroundColor: "#E6E6E6",
    borderRadius: 10,
    padding: 8,
    marginVertical: 4,
    maxWidth: "80%",
  },
  msgText: { fontSize: 16 },
  inputContainer: {
    flexDirection: "row",
    padding: 10,
    borderTopWidth: 1,
    borderColor: "#ccc",
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 10,
    marginRight: 10,
  },
});

import React, { useState } from 'react';
import Header from './components/Header.jsx';
import SuggestedQuestions from './components/SuggestedQuestions.jsx';
import ChatWindow from './components/ChatWindow.jsx';
import InputBar from './components/InputBar.jsx';
import './App.css';

function App() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: 'Bom Dia Agente Portuário, como posso te ajudar?',
      sender: 'bot',
    },
  ]);

  const WEBHOOK_URL = "https://n8n.hackathon.souamigu.org.br/webhook/chat";

  const handleSendMessage = async (text) => {

    const newMessage = {
      id: messages.length + 1,
      text: text,
      sender: 'user',
    };
    setMessages((prev) => [...prev, newMessage]);

    try {

      const response = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: text }),
      });

      const data = await response.json();

      if (data.message) {
        setMessages((prev) => [
          ...prev,
          {
            id: prev.length + 1,
            text: data.message,
            sender: "bot",
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: prev.length + 1,
            text: "⚠ O bot não enviou uma resposta válida.",
            sender: "bot",
          },
        ]);
      }
    } catch (error) {
      console.error("Erro ao enviar mensagem para o n8n:", error);
      setMessages((prev) => [
        ...prev,
        {
          id: prev.length + 1,
          text: "⚠ Erro ao conectar com o servidor. Tente novamente.",
          sender: "bot",
        },
      ]);
    }
  };

  return (
    <div className="app-container">
      <div className="chat-frame">
        <Header />
        <SuggestedQuestions onQuestionClick={handleSendMessage} />
        <ChatWindow messages={messages} />
        <InputBar onSendMessage={handleSendMessage} />
      </div>
    </div>
  );
}

export default App;
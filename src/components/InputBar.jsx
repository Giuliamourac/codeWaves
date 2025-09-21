import React, { useState } from 'react';
import { IoPaperPlaneOutline } from 'react-icons/io5';
import './InputBar.css';

const InputBar = ({ onSendMessage }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onSendMessage(text);
      setText('');
    }
  };

  return (
    <form className="input-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Faça a sua pergunta"
      />
      <button type="submit">
        <IoPaperPlaneOutline size={24} />
      </button>
    </form>
  );
};

export default InputBar;
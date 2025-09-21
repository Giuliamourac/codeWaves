import React from 'react';
import './SuggestedQuestions.css';

const SuggestedQuestions = ({ onQuestionClick }) => {
  const questions = [
    'Quais navios estão programados para hoje?',
    'Qual é o horário de chegada do próximo navio?',
    'Há alguma pendência para os navios que atracam hoje?',
  ];

  return (
    <div className="suggested-questions">
      {questions.map((q, index) => (
        <button key={index} onClick={() => onQuestionClick(q)} className="question-button">
          {q}
        </button>
      ))}
    </div>
  );
};

export default SuggestedQuestions;
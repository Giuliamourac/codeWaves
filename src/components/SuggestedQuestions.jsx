import React from 'react';
import './SuggestedQuestions.css';

const SuggestedQuestions = ({ onQuestionClick }) => {
  const questions = [
    'Qual o horário do próximo navio que irá atracar?',
    'Algum barco que irá atracar hoje tem pendências?',
    'Desejo a planilha de navios de hoje',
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
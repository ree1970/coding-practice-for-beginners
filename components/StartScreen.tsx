
import React from 'react';

interface StartScreenProps {
  onStart: () => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center flex flex-col items-center gap-6 animate-fade-in-up">
      <h1 className="text-4xl md:text-5xl font-bold text-pastel-pink" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.1)' }}>
        はじめてのコーディング練習
      </h1>
      <div className="text-7xl md:text-8xl my-4 animate-bounce">
        🎨
      </div>
      <p className="text-gray-600 text-lg">
        HTML, CSS, JavaScriptを学んで、<br />
        自分だけのクイズアプリを完成させよう！
      </p>
      <button
        onClick={onStart}
        className="mt-6 bg-pink-400 hover:bg-pink-500 text-white font-bold py-3 px-8 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-pink-300"
      >
        はじめる
      </button>
    </div>
  );
};

export default StartScreen;

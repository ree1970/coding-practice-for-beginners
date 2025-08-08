
import React, { useState, useCallback } from 'react';
import { GamePhase } from './types';
import { HTML_CODE, CSS_CODE, JS_CODE } from './constants';
import StartScreen from './components/StartScreen';
import PracticeScreen from './components/PracticeScreen';
import CompletedApp from './components/CompletedApp';

function App() {
  const [phase, setPhase] = useState<GamePhase>(GamePhase.Start);
  const [userCodes, setUserCodes] = useState({
    html: '',
    css: '',
    js: '',
  });

  const handleStart = useCallback(() => {
    setPhase(GamePhase.HtmlPractice);
  }, []);
  
  const handleRestart = useCallback(() => {
    setUserCodes({ html: '', css: '', js: '' });
    setPhase(GamePhase.Start);
  }, []);

  const handleNextPhase = useCallback(() => {
    switch (phase) {
      case GamePhase.HtmlPractice:
        setPhase(GamePhase.CssPractice);
        break;
      case GamePhase.CssPractice:
        setPhase(GamePhase.JsPractice);
        break;
      case GamePhase.JsPractice:
        setPhase(GamePhase.Completed);
        break;
    }
  }, [phase]);

  const renderContent = () => {
    switch (phase) {
      case GamePhase.Start:
        return <StartScreen onStart={handleStart} />;
      case GamePhase.HtmlPractice:
        return (
          <PracticeScreen
            phase={GamePhase.HtmlPractice}
            sampleCode={HTML_CODE}
            userCode={userCodes.html}
            setUserCode={(code) => setUserCodes(prev => ({ ...prev, html: code }))}
            onNext={handleNextPhase}
          />
        );
      case GamePhase.CssPractice:
        return (
          <PracticeScreen
            phase={GamePhase.CssPractice}
            sampleCode={CSS_CODE}
            userCode={userCodes.css}
            setUserCode={(code) => setUserCodes(prev => ({ ...prev, css: code }))}
            onNext={handleNextPhase}
          />
        );
      case GamePhase.JsPractice:
        return (
          <PracticeScreen
            phase={GamePhase.JsPractice}
            sampleCode={JS_CODE}
            userCode={userCodes.js}
            setUserCode={(code) => setUserCodes(prev => ({ ...prev, js: code }))}
            onNext={handleNextPhase}
          />
        );
      case GamePhase.Completed:
        return (
          <CompletedApp
            htmlCode={userCodes.html}
            cssCode={userCodes.css}
            jsCode={userCodes.js}
            onRestart={handleRestart}
          />
        );
      default:
        return <StartScreen onStart={handleStart} />;
    }
  };

  return (
    <div className="bg-pastel-bg min-h-screen w-full flex items-center justify-center p-4 font-sans">
      {renderContent()}
    </div>
  );
}

export default App;

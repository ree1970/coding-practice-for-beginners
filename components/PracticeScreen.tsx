import React, { useMemo, useCallback } from 'react';
import { GamePhase } from '../types';

interface PracticeScreenProps {
  phase: GamePhase;
  sampleCode: string;
  userCode: string;
  setUserCode: (code: string) => void;
  onNext: () => void;
}

const phaseInfo = {
  [GamePhase.HtmlPractice]: { title: 'Phase 1: HTML', language: 'html' },
  [GamePhase.CssPractice]: { title: 'Phase 2: CSS', language: 'css' },
  [GamePhase.JsPractice]: { title: 'Phase 3: JavaScript', language: 'javascript' },
};

// For all phases, this shows the sample code with feedback colors.
const SampleCodeDisplay: React.FC<{ sampleCode: string; userCode: string }> = ({ sampleCode, userCode }) => {
  const normalizedUserCode = useMemo(() => userCode.replace(/\r\n/g, '\n'), [userCode]);

  const coloredSampleCode = useMemo(() => {
    let i = 0;
    // Find the first differing character
    while (i < normalizedUserCode.length && i < sampleCode.length && normalizedUserCode[i] === sampleCode[i]) {
      i++;
    }

    const correctPart = sampleCode.slice(0, i);

    // If there is a mistake in the user code
    if (i < normalizedUserCode.length) {
      const incorrectLen = normalizedUserCode.length - i;
      const incorrectPart = sampleCode.slice(i, i + incorrectLen);
      const remainingPart = sampleCode.slice(i + incorrectLen);
      return (
        <>
          <span className="bg-custom-blue">{correctPart}</span>
          <span className="bg-custom-pink">{incorrectPart}</span>
          <span>{remainingPart}</span>
        </>
      );
    } else {
      // User has typed a correct prefix, or the code is fully correct.
      const remainingPart = sampleCode.slice(i);
      return (
        <>
          <span className="bg-custom-blue">{correctPart}</span>
          <span>{remainingPart}</span>
        </>
      );
    }
  }, [sampleCode, normalizedUserCode]);

  const lines = useMemo(() => sampleCode.split('\n'), [sampleCode]);

  return (
    <pre className="text-lg p-4 font-mono leading-loose">
      <div className="flex">
        <div className="text-right text-gray-400 pr-4 select-none">
          {lines.map((_, i) => <div key={i}>{i + 1}</div>)}
        </div>
        <code className="text-left text-gray-800 whitespace-pre">
          {coloredSampleCode}
        </code>
      </div>
    </pre>
  );
};

// A simple, styled textarea for all phases.
const UserInputArea: React.FC<{
  userCode: string;
  setUserCode: (code: string) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLTextAreaElement>) => void;
}> = ({ userCode, setUserCode, onKeyDown }) => {
  return (
    <textarea
      value={userCode}
      onChange={(e) => setUserCode(e.target.value)}
      onKeyDown={onKeyDown}
      spellCheck="false"
      autoCapitalize="off"
      autoComplete="off"
      autoCorrect="off"
      className="w-full h-full p-4 bg-white font-mono text-lg leading-loose resize-none border-2 border-pastel-pink rounded-lg focus:outline-none focus:ring-2 focus:ring-pastel-pink"
      aria-label="Code Input Area"
    />
  );
};

const PracticeScreen: React.FC<PracticeScreenProps> = ({ phase, sampleCode, userCode, setUserCode, onNext }) => {
  const { title } = phaseInfo[phase] || { title: 'Practice' };

  const isCompleted = useMemo(() => {
    const normalize = (str: string) => str.replace(/\r\n/g, '\n').trim();
    return normalize(userCode) === normalize(sampleCode);
  }, [userCode, sampleCode]);

  const handleReset = useCallback(() => {
    setUserCode('');
  }, [setUserCode]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const { selectionStart, selectionEnd, value } = target;
      const newValue = value.substring(0, selectionStart) + '  ' + value.substring(selectionEnd);
      setUserCode(newValue);
      setTimeout(() => {
        target.selectionStart = target.selectionEnd = selectionStart + 2;
      }, 0);
    }
  }, [setUserCode]);

  return (
    <div className="w-full max-w-7xl h-[85vh] bg-white rounded-2xl shadow-xl p-6 flex flex-col gap-4">
      <h2 className="text-3xl font-bold text-center text-gray-700">{title} 🎨</h2>
      <div className="flex-grow grid grid-cols-1 md:grid-cols-2 gap-4 h-[calc(100%-120px)] min-h-0">
        {/* Sample Code Column */}
        <div className="flex flex-col min-w-0">
          <h3 className="text-xl font-semibold mb-2 text-gray-600 flex-shrink-0">見本コード</h3>
          <div className="flex-grow relative bg-gray-100 rounded-lg">
            <div className="absolute inset-0 overflow-auto">
              <SampleCodeDisplay sampleCode={sampleCode} userCode={userCode} />
            </div>
          </div>
        </div>
        
        {/* Input Area Column */}
        <div className="flex flex-col">
          <h3 className="text-xl font-semibold mb-2 text-gray-600 flex-shrink-0">入力エリア</h3>
          <div className="flex-grow">
            <UserInputArea
              userCode={userCode}
              setUserCode={setUserCode}
              onKeyDown={handleKeyDown}
            />
          </div>
        </div>
      </div>
      <div className="flex justify-center items-center gap-4 pt-4">
        <button
          onClick={handleReset}
          className="bg-gray-400 hover:bg-gray-500 text-white font-bold py-3 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105"
        >
          リセット
        </button>
        <button
          onClick={onNext}
          disabled={!isCompleted}
          className={`font-bold py-3 px-8 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 ${
            isCompleted
              ? (phase === GamePhase.JsPractice ? 'bg-green-400 hover:bg-green-500' : 'bg-blue-400 hover:bg-blue-500') + ' text-white'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          {phase === GamePhase.JsPractice ? (isCompleted ? 'アプリ完成！ ✨' : 'アプリ完成！ ✨') : '次へ →'}
        </button>
      </div>
    </div>
  );
};

export default PracticeScreen;
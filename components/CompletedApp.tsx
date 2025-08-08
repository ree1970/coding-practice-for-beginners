
import React, { useMemo } from 'react';

interface CompletedAppProps {
  htmlCode: string;
  cssCode: string;
  jsCode: string;
  onRestart: () => void;
}

const CompletedApp: React.FC<CompletedAppProps> = ({ htmlCode, cssCode, jsCode, onRestart }) => {
  const iframeSrcDoc = useMemo(() => {
    return `
      <!DOCTYPE html>
      <html lang="ja">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          ${cssCode}
        </style>
      </head>
      <body>
        ${htmlCode}
        <script>
          ${jsCode}
        </script>
      </body>
      </html>
    `;
  }, [htmlCode, cssCode, jsCode]);

  return (
    <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl p-6 flex flex-col items-center gap-6">
      <h2 className="text-3xl font-bold text-green-500">🎉 完成おめでとう！ 🎉</h2>
      <p className="text-gray-600 text-center">
        あなたが書いたコードで、クイズアプリが完成しました！<br />
        実際に動かして遊んでみよう！
      </p>
      <div className="w-full h-[50vh] md:h-[60vh] border-4 border-pastel-green rounded-lg overflow-hidden bg-gray-100">
        <iframe
          srcDoc={iframeSrcDoc}
          title="Completed Quiz App"
          className="w-full h-full"
          sandbox="allow-scripts"
        />
      </div>
      <button
        onClick={onRestart}
        className="mt-4 bg-pink-400 hover:bg-pink-500 text-white font-bold py-3 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105"
      >
        もう一度練習する
      </button>
    </div>
  );
};

export default CompletedApp;

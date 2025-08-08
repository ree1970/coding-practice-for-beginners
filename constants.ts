
export const HTML_CODE = `
<div id="quiz-container">
  <h1>プログラミングクイズ！</h1>
  <p id="question"></p>
  <div id="choices" class="choices-container"></div>
  <button id="next-btn" class="hidden">次の問題へ</button>
  <p id="result"></p>
</div>
`.trim();

export const CSS_CODE = `
body {
  background-color: #f0f8ff;
  font-family: sans-serif;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  margin: 0;
}

#quiz-container {
  background-color: white;
  padding: 2rem;
  border-radius: 15px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  text-align: center;
  width: 90%;
  max-width: 500px;
}

h1 {
  color: #4a4a4a;
}

.choices-container {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin: 20px 0;
}

.choice-btn {
  background-color: #add8e6;
  color: #333;
  border: none;
  padding: 15px;
  border-radius: 10px;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.3s;
}

.choice-btn:hover:not(:disabled) {
  background-color: #87ceeb;
}

.choice-btn.correct {
  background-color: #90ee90;
}

.choice-btn.wrong {
  background-color: #ffcccb;
}

.choice-btn:disabled {
  cursor: not-allowed;
}

#next-btn {
  background-color: #f0e68c;
  color: #333;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  margin-top: 10px;
  transition: background-color 0.3s;
}

#next-btn:hover {
  background-color: #eedd82;
}

.hidden {
  display: none;
}
`.trim();

export const JS_CODE = `
const quizData = [
  {
    question: "HTMLの正式名称は？",
    choices: ["HyperText Markup Language", "High-level Textual Language", "Hyperlink and Text Markup"],
    answer: "HyperText Markup Language"
  },
  {
    question: "CSSで文字色を変えるプロパティは？",
    choices: ["font-color", "text-color", "color"],
    answer: "color"
  },
  {
    question: "JavaScriptで変数を宣言するキーワードは？",
    choices: ["var", "let", "const"],
    answer: "const"
  }
];

const questionEl = document.getElementById('question');
const choicesEl = document.getElementById('choices');
const nextBtn = document.getElementById('next-btn');
const resultEl = document.getElementById('result');

let currentQuiz = 0;
let score = 0;

function loadQuiz() {
  resultEl.textContent = '';
  nextBtn.classList.add('hidden');
  const currentQuizData = quizData[currentQuiz];
  questionEl.textContent = currentQuizData.question;
  choicesEl.innerHTML = '';
  currentQuizData.choices.forEach(choice => {
    const button = document.createElement('button');
    button.textContent = choice;
    button.classList.add('choice-btn');
    button.addEventListener('click', selectAnswer);
    choicesEl.appendChild(button);
  });
}

function selectAnswer(e) {
  const selectedBtn = e.target;
  const answer = quizData[currentQuiz].answer;
  const choiceBtns = document.querySelectorAll('.choice-btn');

  choiceBtns.forEach(btn => {
    btn.disabled = true;
    if (btn.textContent === answer) {
      btn.classList.add('correct');
    }
  });

  if (selectedBtn.textContent === answer) {
    score++;
    selectedBtn.classList.add('correct');
  } else {
    selectedBtn.classList.add('wrong');
  }

  nextBtn.classList.remove('hidden');
}

nextBtn.addEventListener('click', () => {
  currentQuiz++;
  if (currentQuiz < quizData.length) {
    loadQuiz();
  } else {
    quizEl = document.getElementById('quiz-container');
    quizEl.innerHTML = \`<h2>クイズ終了！</h2><p>あなたのスコア: \${score} / \${quizData.length}</p>\`;
  }
});

loadQuiz();
`.trim();

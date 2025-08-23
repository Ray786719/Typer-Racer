// Sample text bank categorized by difficulty
const textSamples = {
  easy: [
    "The quick brown fox jumps over the lazy dog.",
    "Typing is fun and easy to learn.",
    "Practice makes perfect every day."
  ],
  medium: [
    "Typing helps improve hand-eye coordination and speed.",
    "Focus on accuracy before increasing typing pace.",
    "Consistency is the key to faster typing."
  ],
  hard: [
    "Advanced typists master rhythm, precision, and mental focus.",
    "Proper posture and finger placement prevent long-term strain.",
    "Debugging typing errors builds critical attention to detail."
  ]
};

// DOM Elements
const difficultySelect = document.getElementById('difficulty');
const sampleTextDiv = document.getElementById('sample-text');
const startBtn = document.getElementById('start-btn');
const stopBtn = document.getElementById('stop-btn');
const retryBtn = document.getElementById('retry-btn');
const typingInput = document.getElementById('typing-input');
const resultsBox = document.getElementById('results-box');
const resultsText = document.getElementById('results-text');
const bestScoresBox = document.getElementById('best-scores-box');
const bestScoreText = document.getElementById('best-score-text');
const feedbackDiv = document.getElementById('feedback');

// Populate difficulty select options
window.addEventListener('DOMContentLoaded', () => {
  const difficulties = Object.keys(textSamples);
  difficultySelect.innerHTML = difficulties.map(d => `<option value="${d}">${d.charAt(0).toUpperCase() + d.slice(1)}</option>`).join('');
  updateSampleText();
});

// Update sample text when difficulty changes
function updateSampleText() {
  const selectedDifficulty = difficultySelect.value;
  const samples = textSamples[selectedDifficulty];
  const randomIndex = Math.floor(Math.random() * samples.length);
  const randomText = samples[randomIndex];
  sampleTextDiv.textContent = randomText;
  typingInput.value = '';
  feedbackDiv.innerHTML = '';
  resultsBox.style.display = 'none';
  bestScoresBox.style.display = 'none';
  retryBtn.style.display = 'none';
  startBtn.disabled = false;
  stopBtn.disabled = true;
  typingInput.disabled = true;
}

difficultySelect.addEventListener('change', updateSampleText);

// Typing Test Logic
let timerStarted = false;
let startTime = null;
let bestWPM = 0;

startBtn.addEventListener('click', () => {
  typingInput.disabled = false;
  typingInput.focus();
  startBtn.disabled = true;
  stopBtn.disabled = false;
  retryBtn.style.display = 'none';
  typingInput.value = '';
  feedbackDiv.innerHTML = '';
  resultsBox.style.display = 'none';
  bestScoresBox.style.display = 'none';

  timerStarted = true;
  startTime = new Date();
});

stopBtn.addEventListener('click', () => {
  if (!timerStarted) return;

  typingInput.disabled = true;
  startBtn.disabled = false;
  stopBtn.disabled = true;
  retryBtn.style.display = 'inline-block';

  timerStarted = false;
  const endTime = new Date();
  const elapsedTime = (endTime - startTime) / 1000;

  const typedText = typingInput.value.trim();
  const wordCount = typedText.length > 0 ? typedText.split(/\s+/).length : 0;
  const wpm = elapsedTime > 0 ? Math.round((wordCount / elapsedTime) * 60) : 0;

  resultsText.textContent = `You typed ${wordCount} words in ${elapsedTime.toFixed(1)} seconds. WPM: ${wpm}`;
  resultsBox.style.display = 'block';

  if (wpm > bestWPM) {
    bestWPM = wpm;
    bestScoreText.textContent = `🎉 New Record! ${bestWPM} WPM`;
  } else {
    bestScoreText.textContent = `Your best WPM is still: ${bestWPM}`;
  }
  bestScoresBox.style.display = 'block';
});

retryBtn.addEventListener('click', () => {
  updateSampleText();
});

// Real-Time Feedback: compare each character as user types
typingInput.addEventListener('input', () => {
  const userText = typingInput.value;
  const sampleText = sampleTextDiv.textContent || '';
  let feedbackHTML = '';
  for (let i = 0; i < userText.length; i++) {
    const userChar = userText[i];
    const sampleChar = sampleText[i] || '';
    if (userChar === sampleChar) {
      feedbackHTML += `<span class="correct">${userChar}</span>`;
    } else {
      feedbackHTML += `<span class="incorrect">${userChar}</span>`;
    }
  }
  feedbackDiv.innerHTML = feedbackHTML;
});





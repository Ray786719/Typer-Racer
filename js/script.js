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

// Function to update the sample text
function updateSampleText() {
  const selectedDifficulty = difficultySelect.value;
  const samples = textSamples[selectedDifficulty];
  const randomIndex = Math.floor(Math.random() * samples.length);
  const randomText = samples[randomIndex];
  sampleTextDiv.textContent = randomText;
}

// Event listener for difficulty change
difficultySelect.addEventListener('change', updateSampleText);

// Load a default sample on page load
window.addEventListener('DOMContentLoaded', updateSampleText);

// ==== Element Selectors ====

// Modal
const instructionsBtn = document.querySelector('.instructions-btn');
const modal = document.getElementById('instructionsModal');
const closeModal = document.querySelector('.close');

// Typing Controls
const startBtn = document.getElementById('start-btn');
const stopBtn = document.getElementById('stop-btn');
const typingInput = document.getElementById('typing-input');

// ==== Instructions Modal Logic ====
instructionsBtn.addEventListener('click', () => {
  modal.style.display = 'block';
});

closeModal.addEventListener('click', () => {
  modal.style.display = 'none';
});

window.addEventListener('click', (event) => {
  if (event.target == modal) {
    modal.style.display = 'none';
  }
});

// ==== Typing Test Logic ====

let timerStarted = false;
let startTime = null;

startBtn.addEventListener('click', () => {
  typingInput.disabled = false;
  typingInput.focus();
  startBtn.disabled = true;
  stopBtn.disabled = false;
  typingInput.value = '';

  timerStarted = true;
  startTime = new Date();
});

stopBtn.addEventListener('click', () => {
  if (!timerStarted) return;

  typingInput.disabled = true;
  startBtn.disabled = false;
  stopBtn.disabled = true;

  timerStarted = false;
  const endTime = new Date();
  const elapsedTime = (endTime - startTime) / 1000;

  const typedText = typingInput.value.trim();
  const wordCount = typedText.split(/\s+/).length;
  const wpm = Math.round((wordCount / elapsedTime) * 60);

  alert(`You typed ${wordCount} words in ${elapsedTime.toFixed(1)} seconds.\nWPM: ${wpm}`);
});



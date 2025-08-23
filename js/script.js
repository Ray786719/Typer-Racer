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
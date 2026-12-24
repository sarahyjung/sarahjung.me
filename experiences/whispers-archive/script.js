// Whispers already living in the archive

const whispers = [
  "Sometimes I miss people who are still in my life.",
  "I pretend I'm okay because I don't know how to explain that I'm not.",
  "I wonder if anyone remembers the little things I do.",
  "I am scared of becoming someone I don't recognize.",
  "There is a version of me that only exists in my memories.",
  "I wish I could go back to a moment without knowing it would end.",
  "I often feel lonely even when I am surrounded by people.",
  "Sometimes I wish someone would ask me how I really am.",
  "I still think about the things I never got to say.",
  "I am afraid that I am running out of time.",
  "I wish I could see myself through someone else's eyes.",
  "I miss the person I was before everything changed.",
  "I have dreams I am too afraid to tell anyone about.",
  "Sometimes I feel like everyone else knows something I don't.",
  "I hope the future version of me is happy.",
  "I act like I don't care, but I care more than anyone knows.",
  "I wonder if the people I miss ever think about me.",
  "I wish I could be a little kinder to myself.",
  "There are memories I revisit just to feel something again.",
  "I am still figuring out who I am supposed to be."
];

const whisperButton = document.getElementById("whisper-button");
const whisperText = document.getElementById("whisper-text");
const paper = document.getElementById("paper");

let previousWhisper = -1;

// Reveal a random whisper

whisperButton.addEventListener("click", function () {

  let randomIndex;

  do {
    randomIndex = Math.floor(Math.random() * whispers.length);
  } while (randomIndex === previousWhisper);

  previousWhisper = randomIndex;

  paper.classList.remove("reveal");

  // Restart animation
  void paper.offsetWidth;

  whisperText.textContent = whispers[randomIndex];

  paper.classList.add("reveal");
});


// Character counter

const whisperInput = document.getElementById("whisper-input");
const characterCount = document.getElementById("character-count");

whisperInput.addEventListener("input", function () {
  characterCount.textContent = whisperInput.value.length + " / 300";
});


// Submit a whisper

const whisperForm = document.getElementById("whisper-form");
const submissionMessage = document.getElementById("submission-message");

whisperForm.addEventListener("submit", function (event) {

  event.preventDefault();

  const newWhisper = whisperInput.value.trim();

  if (newWhisper.length === 0) {
    return;
  }

  // Add the new whisper to the current browser session
  whispers.push(newWhisper);

  submissionMessage.textContent =
    "Your whisper has found a place in the archive. ✧";

  whisperInput.value = "";
  characterCount.textContent = "0 / 300";

});

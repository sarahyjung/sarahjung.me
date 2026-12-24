const worryInput = document.getElementById("worry-input");
const releaseButton = document.getElementById("release-button");
const sky = document.getElementById("sky");
const skyMessage = document.getElementById("sky-message");

releaseButton.addEventListener("click", function () {

  const worry = worryInput.value.trim();

  // Don't create an empty bubble
  if (worry.length === 0) {
    worryInput.focus();
    worryInput.placeholder = "Write something you want to let go of...";
    return;
  }

  // Create the bubble
  const bubble = document.createElement("div");

  bubble.classList.add("worry-bubble");

  // Use textContent so visitor input is treated as text, not HTML
  bubble.textContent = worry;

  // Random horizontal position within the sky
  const maxLeft = Math.max(0, sky.clientWidth - Math.min(sky.clientWidth * 0.75, 290));

  const randomLeft = Math.random() * maxLeft;

  bubble.style.left = randomLeft + "px";

  // Add the bubble to the sky
  sky.appendChild(bubble);

  // Hide the initial message
  skyMessage.classList.add("hidden");

  // Clear the input
  worryInput.value = "";

  // Remove bubble after animation finishes
  bubble.addEventListener("animationend", function () {
    bubble.remove();

    // Show the message again when no bubbles remain
    if (sky.querySelectorAll(".worry-bubble").length === 0) {
      skyMessage.classList.remove("hidden");
    }
  });

});

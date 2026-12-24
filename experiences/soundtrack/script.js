// Song collection

const songs = [
  {
    title: "The Night We Met",
    artist: "Lord Huron",
    feeling: "A memory you can't let go of.",
    description: "For the moments you wish you could return to, even just for a second."
  },
  {
    title: "Space Song",
    artist: "Beach House",
    feeling: "A beautiful kind of loneliness.",
    description: "For when the world feels far away and your thoughts become their own universe."
  },
  {
    title: "Liability",
    artist: "Lorde",
    feeling: "Feeling like too much.",
    description: "For the times you wonder whether people would be better off without the complicated parts of you."
  },
  {
    title: "Moon Song",
    artist: "Phoebe Bridgers",
    feeling: "Loving someone quietly.",
    description: "For the feelings that remain, even when you know you should let them go."
  },
  {
    title: "Ribs",
    artist: "Lorde",
    feeling: "Afraid of growing up.",
    description: "For the strange feeling of watching time pass while wishing everything could stay the same."
  },
  {
    title: "Fourth of July",
    artist: "Sufjan Stevens",
    feeling: "Something you never got to say goodbye to.",
    description: "For the memories and people that stay with you long after they've disappeared."
  },
  {
    title: "I Know the End",
    artist: "Phoebe Bridgers",
    feeling: "Holding everything inside.",
    description: "For when your thoughts feel bigger than the words you have to describe them."
  },
  {
    title: "Everything I Wanted",
    artist: "Billie Eilish",
    feeling: "Wanting to be understood.",
    description: "For the part of you that wishes someone could see what is happening beneath the surface."
  },
  {
    title: "My Love Mine All Mine",
    artist: "Mitski",
    feeling: "Trying to hold onto something beautiful.",
    description: "For the little things that make life feel meaningful, even when everything else changes."
  },
  {
    title: "Somewhere Only We Know",
    artist: "Keane",
    feeling: "Missing a place that no longer exists.",
    description: "For a time in your life that you can visit in your memories but never return to."
  },
  {
    title: "Mirrorball",
    artist: "Taylor Swift",
    feeling: "Trying to be everything for everyone.",
    description: "For the version of yourself that keeps shining, even when you feel unseen."
  },
  {
    title: "Apocalypse",
    artist: "Cigarettes After Sex",
    feeling: "A feeling that never really ended.",
    description: "For the people and moments that still feel close, no matter how much time has passed."
  },
  {
    title: "Bags",
    artist: "Clairo",
    feeling: "Afraid to admit how you feel.",
    description: "For the words sitting on the tip of your tongue that never quite make it out."
  },
  {
    title: "Vienna",
    artist: "Billy Joel",
    feeling: "Feeling behind in life.",
    description: "For the reminder that you don't have to figure everything out all at once."
  },
  {
    title: "Ivy",
    artist: "Frank Ocean",
    feeling: "Remembering who you used to be with someone.",
    description: "For the strange ache of looking back at something that once felt permanent."
  },
  {
    title: "Dreams",
    artist: "Fleetwood Mac",
    feeling: "Learning to let go.",
    description: "For when you know things are changing, even if you're not quite ready."
  },
  {
    title: "Fade Into You",
    artist: "Mazzy Star",
    feeling: "Wanting to be close to someone.",
    description: "For the kind of longing that is difficult to put into words."
  },
  {
    title: "Youth",
    artist: "Daughter",
    feeling: "Trying to understand the past.",
    description: "For the pieces of your life that shaped you, even when you didn't understand them."
  }
];

const secretInput = document.getElementById("secret-input");
const characterCount = document.getElementById("character-count");
const revealButton = document.getElementById("reveal-button");
const resultSection = document.getElementById("result-section");

const feelingTitle = document.getElementById("feeling-title");
const feelingDescription = document.getElementById("feeling-description");
const songTitle = document.getElementById("song-title");
const songArtist = document.getElementById("song-artist");
const songLink = document.getElementById("song-link");

const anotherButton = document.getElementById("another-button");

let previousSong = -1;


// Character counter

secretInput.addEventListener("input", function () {
  characterCount.textContent =
    secretInput.value.length + " / 500";
});


// Choose a random song

function revealSong() {

  let randomIndex;

  do {
    randomIndex = Math.floor(Math.random() * songs.length);
  } while (randomIndex === previousSong);

  previousSong = randomIndex;

  const selectedSong = songs[randomIndex];

  feelingTitle.textContent = selectedSong.feeling;
  feelingDescription.textContent = selectedSong.description;

  songTitle.textContent = selectedSong.title;
  songArtist.textContent = selectedSong.artist;

  // Use Spotify search instead of a possibly incorrect track ID
  const search = encodeURIComponent(
    selectedSong.title + " " + selectedSong.artist
  );

  songLink.href = "https://open.spotify.com/search/" + search;

  resultSection.classList.remove("visible");

  // Restart reveal animation
  void resultSection.offsetWidth;

  resultSection.classList.add("visible");

}


// Reveal first song

revealButton.addEventListener("click", function () {

  const secret = secretInput.value.trim();

  if (secret.length === 0) {
    secretInput.focus();
    secretInput.placeholder =
      "Write something first... even just a few words.";
    return;
  }

  revealSong();

  resultSection.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });

});


// Generate another song

anotherButton.addEventListener("click", function () {

  revealSong();

});

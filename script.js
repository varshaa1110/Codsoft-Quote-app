const quotes = {
  motivation: [
    { text: "Push yourself, because no one else will.", author: "Unknown" },
    { text: "Dream big and dare to fail.", author: "Norman Vaughan" }
  ],
  inspiration: [
    { text: "Believe you can and you're halfway there.", author: "T. Roosevelt" },
    { text: "Your limitation is only your imagination.", author: "Unknown" }
  ],
  health: [
    { text: "Health is wealth.", author: "Unknown" },
    { text: "Take care of your body.", author: "Jim Rohn" }
  ],
  love: [
    { text: "Love is composed of a single soul.", author: "Aristotle" },
    { text: "Where there is love, there is life.", author: "Gandhi" }
  ],
  friendship: [
    { text: "Friendship is another word for love.", author: "Unknown" },
    { text: "True friends are never apart.", author: "Unknown" }
  ],
  gratitude: [
    { text: "Gratitude turns what we have into enough.", author: "Unknown" },
    { text: "Be thankful for today.", author: "Unknown" }
  ]
};

let currentTopic = null;

function selectTopic(topic) {
  currentTopic = topic;
  newQuote();
}

function newQuote() {
  if (!currentTopic) return;

  const list = quotes[currentTopic];
  const q = list[Math.floor(Math.random() * list.length)];

  document.getElementById("quote").innerText = `"${q.text}"`;
  document.getElementById("author").innerText = `– ${q.author}`;
}

/* Theme Toggle */
document.getElementById("themeToggle").onclick = () => {
  document.body.classList.toggle("dark");
};

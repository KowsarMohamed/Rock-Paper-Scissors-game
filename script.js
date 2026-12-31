// Store the choices in an array
const choices = ["Rock", "Paper", "Scissors"];

// Object to track the score
let score = {
  player: 0,
  computer: 0
};

// Main game function
function playGame(playerChoice) {

  // Computer randomly chooses
  const computerChoice =
    choices[Math.floor(Math.random() * choices.length)];

  // Show choices
  document.getElementById("player-choice").textContent =
    "You: " + playerChoice;

  document.getElementById("computer-choice").textContent =
    "Computer: " + computerChoice;

  // Get result elements
  const result = document.getElementById("result");
  const turn = document.getElementById("turn");

  // Decide the winner using if/else
  if (playerChoice === computerChoice) {

    result.textContent = "🤝 It's a Tie!";
    turn.textContent = "Nobody wins this round!";

  } else if (
    (playerChoice === "Rock" && computerChoice === "Scissors") ||
    (playerChoice === "Paper" && computerChoice === "Rock") ||
    (playerChoice === "Scissors" && computerChoice === "Paper")
  ) {

    score.player++;

    result.textContent = "🎉 You Win!";
    turn.textContent = "Great job! Your turn again.";

  } else {

    score.computer++;

    result.textContent = "💻 Computer Wins!";
    turn.textContent = "Try again! You can beat it.";

  }

  // Update scoreboard
  document.getElementById("player-score").textContent =
    score.player;

  document.getElementById("computer-score").textContent =
    score.computer;
}

// Reset the game
function resetGame() {

  score.player = 0;
  score.computer = 0;

  document.getElementById("player-score").textContent = 0;
  document.getElementById("computer-score").textContent = 0;

  document.getElementById("player-choice").textContent = "You: -";
  document.getElementById("computer-choice").textContent = "Computer: -";

  document.getElementById("result").textContent = "Let's Play!";
  document.getElementById("turn").textContent =
    "Your turn! Choose your move.";
}

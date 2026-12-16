let boxes = document.querySelectorAll(".box");
let statusText = document.querySelector("#status");
let resetBtn = document.querySelector("#reset");

let board = ["", "", "", "", "", "", "", "", ""];
let player = "X";
let gameOver = false;

let winPatterns = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
];

// Add click event to all boxes
boxes.forEach((box, index) => {
  box.addEventListener("click", () => play(index));
});

resetBtn.addEventListener("click", resetGame);

statusText.textContent = `${player} turn`;

function play(index) {
  // If already filled or game ended
  if (board[index] !== "" || gameOver) {
    return;
  }

  // Put player symbol
  board[index] = player;
  boxes[index].textContent = player;

  // Color
  if (player === "X") {
    boxes[index].style.color = "red";
  } else {
    boxes[index].style.color = "blue";
  }

  // Check winner
  if (checkWinner()) {
    statusText.textContent = `${player} wins`;
    gameOver = true;
    return;
  }

  // Check draw
  if (!board.includes("")) {
    statusText.textContent = "Match Draw";
    gameOver = true;
    return;
  }

  // Change player
  player = player === "X" ? "O" : "X";
  statusText.textContent = `${player} turn`;
}

function checkWinner() {
  for (let pattern of winPatterns) {
    let a = board[pattern[0]];
    let b = board[pattern[1]];
    let c = board[pattern[2]];

    if (a !== "" && a === b && b === c) {
      return true;
    }
  }
  return false;
}

function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  player = "X";
  gameOver = false;

  boxes.forEach(box => {
    box.textContent = "";
  });

  statusText.textContent = `${player} turn`;
}
const icons = {
  "Educational": "📚",
  "Racing & Driving": "🚗",
  "Puzzle & Brain": "🧩",
  "Sports": "⚽",
  "Arcade & Action": "🕹️",
  "Adventure & Exploration": "🌍",
  "Creative & Casual": "🎨",
 
"Multiplayer & Party": "👥"
};

const area = document.querySelector("#gameArea");
const board = document.querySelector("#board");
const status = document.querySelector("#gameStatus");

let cells = Array(9).fill("");
let player = "X";
let finished = false;

function draw() {
  board.innerHTML = cells.map((v, i) =>
    `<button class="cell ${v.toLowerCase()}" data-i="${i}" aria-label="Cell ${i + 1}">${v}</button>`
  ).join("");
}

function check() {
  const lines = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
  ];

  const win = lines.find(l =>
    cells[l[0]] &&
    cells[l[0]] === cells[l[1]] &&
    cells[l[1]] === cells[l[2]]
  );

  if (win) {
    finished = true;
    status.textContent = `Player ${player} wins!`;
    return;
  }

  if (cells.every(Boolean)) {
    finished = true;
    status.textContent = "It's a draw!";
    return;
  }

  player = player === "X" ? "O" : "X";
  status.textContent = `Player ${player}'s turn`;
}

document.querySelector("#openTtt").addEventListener("click", () => {
  area.classList.remove("hidden");
  area.scrollIntoView({ behavior: "smooth" });
});

document.querySelector("#closeGame").addEventListener("click", () => {
  area.classList.add("hidden");
});

document.querySelector("#resetGame").addEventListener("click", () => {
  cells = Array(9).fill("");
  player = "X";
  finished = false;
  status.textContent = "Player X's turn";
  draw();
});

board.addEventListener("click", e => {
  const b = e.target.closest("[data-i]");
  if (!b || finished || cells[+b.dataset.i]) return;

  cells[+b.dataset.i] = player;
  draw();
  check();
});

draw();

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
document.querySelector("#closeGame").addEventListener("click",()=>area.classList.add("hidden"));
document.querySelector("#resetGame").addEventListener("click",()=>{cells=Array(9).fill("");player="X";finished=false;status.textContent="Player X's turn";draw()});
board.addEventListener("click",e=>{const b=e.target.closest("[data-i]");if(!b||finished||cells[+b.dataset.i])return;cells[+b.dataset.i]=player;draw();check()});draw();

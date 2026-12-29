import games from "./games-data.js";
const grid=document.querySelector("#gameGrid"), search=document.querySelector("#searchBox"), category=document.querySelector("#categoryFilter"), mode=document.querySelector("#modeFilter"), shown=document.querySelector("#shownCount");
const cats=[...new Set(games.map(g=>g.category))].sort();
cats.forEach(c=>{const o=document.createElement("option");o.value=c;o.textContent=c;category.append(o)});
const icons={"Educational":"🧠","Racing & Driving":"🏎️","Sports":"⚽","Arcade & Action":"🕹️","Puzzle & Brain":"🧩","Adventure & Exploration":"🌍","Creative & Casual":"🎨","Multiplayer & Party":"👥"};
function render(){const q=search.value.trim().toLowerCase();const list=games.filter(g=>(category.value==="All"||g.category===category.value)&&(mode.value==="All"||g.status===mode.value)&&g.title.toLowerCase().includes(q));grid.innerHTML=list.map(g=>`<article class="game-card"><span class="emoji">${icons[g.category]||"🎮"}</span><h3>${g.title}</h3><span class="meta">${g.category}</span><button class="${g.status==="soon"?"soon":""}" ${g.status==="soon"?"disabled":""}>${g.status==="ready"?"Play now":"Coming soon"}</button></article>`).join("");shown.textContent=`Showing ${list.length} of ${games.length} games`;}
search.addEventListener("input",render);category.addEventListener("change",render);mode.addEventListener("change",render);render();
const area=document.querySelector("#gameArea"),board=document.querySelector("#board"),status=document.querySelector("#gameStatus");let cells=Array(9).fill(""),player="X",finished=false;
function draw(){board.innerHTML=cells.map((v,i)=>`<button class="cell ${v.toLowerCase()}" data-i="${i}" aria-label="Cell ${i+1}">${v}</button>`).join("");}
function check(){const lines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];const win=lines.find(l=>cells[l[0]]&&cells[l[0]]===cells[l[1]]&&cells[l[1]]===cells[l[2]]);if(win){finished=true;status.textContent=`Player ${player} wins!`;return}if(cells.every(Boolean)){finished=true;status.textContent="It's a draw!";return}player=player==="X"?"O":"X";status.textContent=`Player ${player}'s turn`;}
document.querySelector("#openTtt").addEventListener("click",()=>{area.classList.remove("hidden");area.scrollIntoView({behavior:"smooth"})});
document.querySelector("#closeGame").addEventListener("click",()=>area.classList.add("hidden"));
document.querySelector("#resetGame").addEventListener("click",()=>{cells=Array(9).fill("");player="X";finished=false;status.textContent="Player X's turn";draw()});
board.addEventListener("click",e=>{const b=e.target.closest("[data-i]");if(!b||finished||cells[+b.dataset.i])return;cells[+b.dataset.i]=player;draw();check()});draw();

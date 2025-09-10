// Variables
let level = 1;
let trashCount = 3;
let recycled = 0;
const trashTypes = ["🍌","🍕","🥐","🥨","🥥"];
const trashItems = [];
let started = false;

// Sounds
const catchSound = new Audio("https://www.soundjay.com/button/sounds/button-16.mp3");
const bgMusic = new Audio("https://www.bensound.com/bensound-music/bensound-buddy.mp3");
bgMusic.loop = true;

const message = document.getElementById("message");
const levelDisplay = document.getElementById("level");
const bin = document.getElementById("bin");

// Create Trash Items
function createTrash(num) {
  for (let i = 0; i < num; i++) {
    const t = document.createElement("div");
    t.classList.add("trash");
    t.textContent = trashTypes[Math.floor(Math.random() * trashTypes.length)];
    const size = 50 - level*3 + Math.random()*10;
    t.style.fontSize = `${Math.max(size, 20)}px`;
    t.style.left = Math.random() * (window.innerWidth - 50) + "px";
    t.style.top = Math.random() * (window.innerHeight - 150) + "px";

    // Make draggable
    t.draggable = true;
    t.addEventListener("dragstart", dragStart);
    document.body.appendChild(t);
    trashItems.push(t);

    // Escape logic
    t.addEventListener("mouseenter", () => {
      const offsetX = (Math.random() - 0.5) * 200;
      const offsetY = (Math.random() - 0.5) * 200;
      let newX = parseInt(t.style.left) + offsetX;
      let newY = parseInt(t.style.top) + offsetY;
      newX = Math.max(0, Math.min(window.innerWidth - 50, newX));
      newY = Math.max(0, Math.min(window.innerHeight - 100, newY));
      t.style.left = newX + "px";
      t.style.top = newY + "px";
    });
  }
}

//  Drag and Drop 
let draggedItem = null;
function dragStart(e) {
  draggedItem = e.target;
}

bin.addEventListener("dragover", (e) => e.preventDefault());
bin.addEventListener("drop", () => {
  if (draggedItem) {
    catchSound.play();
    bin.classList.add("active");
    setTimeout(() => bin.classList.remove("active"), 200);
    draggedItem.remove();
    recycled++;
    checkLevelUp();
  }
});

// Level logic 
function checkLevelUp() {
  if (recycled >= trashCount) {
    level++;
    trashCount += 2;
    recycled = 0;
    message.textContent = "Level up! New trash incoming...";
    levelDisplay.textContent = "Level " + level;
    setTimeout(() => createTrash(trashCount), 1000);
  }
}

// Chaos loop 
function chaosLoop() {
  if (Math.random() < 0.002 && trashItems.length > 0) {
    message.textContent = "🐾 A cat shuffled the trash!";
    trashItems.forEach(t => {
      t.style.left = Math.random() * (window.innerWidth - 50) + "px";
      t.style.top = Math.random() * (window.innerHeight - 150) + "px";
    });
  }
  requestAnimationFrame(chaosLoop);
}

// Start game on click 
document.body.addEventListener("click", () => {
  if (!started) {
    started = true;
    bgMusic.play();
    message.textContent = "Catch the trash and drag it into the bin!";
    createTrash(trashCount);
    chaosLoop();
  }
});

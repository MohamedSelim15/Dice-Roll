const button = document.getElementById("roll-button");
const dice = document.getElementById("dice");
const rollHistory = document.getElementById("roll-history");

let historyList = [];

showData();
function rollDice() {
  const random = Math.floor(Math.random() * 6) + 1;
  // console.log(random);
  const diceFace = getDiceFace(random);

  dice.innerHTML = diceFace;
  historyList.push(random);
  updateRollHistory();
}

function updateRollHistory() {
  rollHistory.innerHTML = "";
  for (let i = 0; i < historyList.length; i++) {
    const ListItem = document.createElement("li");
    ListItem.innerHTML = `Roll ${i + 1} : <span>${getDiceFace(
      historyList[i]
    )}</span>`;
    rollHistory.appendChild(ListItem);
  }
  saveData();
}

function getDiceFace(random) {
  switch (random) {
    case 1:
      return "&#9856;";
    case 2:
      return "&#9857;";
    case 3:
      return "&#9858;";
    case 4:
      return "&#9859;";
    case 5:
      return "&#9860;";
    case 6:
      return "&#9861;";
    default:
      return "";
  }
}

button.addEventListener("click", () => {
  dice.classList.add("roll-animation");

  setTimeout(() => {
    dice.classList.remove("roll-animation");
    rollDice();
  }, 1000);
});

function saveData() {
  localStorage.setItem("Rolls", JSON.stringify(historyList));
}

function showData() {
  const saved = localStorage.getItem("Rolls");
  if (saved) {
    historyList = JSON.parse(saved);
    updateRollHistory();
  }
}

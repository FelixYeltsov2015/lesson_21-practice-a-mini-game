const gameElements = document.querySelectorAll(".field-element")
const score = document.getElementById("score")
let points = 0

for (let index = 0; index < gameElements.length; index++) {
const gameElement = gameElements[index]
    gameElement.onclick = function () {
 if (gameElement.dataset.status === "true"){
    gameElement.classList.add("true");
    gameElement.innerText = "✅";
    points++;
    score.innerText = `${points}`
 }
else if (gameElement.dataset.status === "false"){
    gameElement.classList.add("false");
    gameElement.innerText = "❌";
    points--;
    score.innerText = `${points}` 
 }
  else  {
    gameElement.classList.add("stoune");
    gameElement.innerText = "0";
    score.innerText = `${points}` 
 }
    }
}

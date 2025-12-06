var GuessNumber = document.getElementById("GuessNumber");
var result = document.getElementById("result");
var score = document.getElementById("score");
var totalscore = 10;
var randomNumber = Math.floor(Math.random() * 10) + 1;

function checknumber() {
  var enteredNumber = GuessNumber.value;
  if (randomNumber == enteredNumber) {
    console.log("Right");
    result.textContent = "Your Right!";
    alert("You Won!");
  } else {
    totalscore = totalscore - 1;
    score.textContent = "score:" + totalscore;
    result.textContent = "Your Wrong";
  }
}
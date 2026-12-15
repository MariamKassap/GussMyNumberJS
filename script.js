"use strict";
let SecretNumber = Math.floor(Math.random() * 20) + 1;
let score = 20;
let highscore = 0;

document.querySelector(".check").addEventListener("click", function () {
  console.log(SecretNumber);
  const guess = Number(document.querySelector(".guess").value);

  //if there is no input
  if (!guess) {
    document.querySelector(".message").textContent = "enter a number! ";

    //if player wins
  } else if (guess === SecretNumber) {
    document.querySelector("body").style.backgroundColor = "#60b347";
    document.querySelector(".number").style.width = "30rem";
    document.querySelector(".number").textContent = SecretNumber;
    document.querySelector(".message").textContent = "🎉 Correct Number!";
    if (score > highscore) {
      highscore = score;
      document.querySelector(".highscore").textContent = highscore;
    }
    //if palyer loses
  } else if (guess !== SecretNumber) {
    if (score > 1) {
      document.querySelector(".message").textContent =
        guess > SecretNumber ? "Too high !!" : "Too Low!!";
      score--;
      document.querySelector(".score").textContent = score;
    } else {
      document.querySelector(".message").textContent = "💥 You lost the game!";
      document.querySelector(".score").textContent = 0;
    }
  }
});

document.querySelector(".again").addEventListener("click", function () {
  score = 20;
  SecretNumber = Math.floor(Math.random() * 20) + 1;
  document.querySelector("body").style.backgroundColor = "#222";
  document.querySelector(".score").textContent = score;
  document.querySelector(".number").textContent = "?";
  document.querySelector(".guess").value = "";
  document.querySelector(".number").style.width = "15rem";
  document.querySelector(".message").textContent = "start guessing again..";
});

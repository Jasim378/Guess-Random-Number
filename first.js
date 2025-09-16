let guessNumber = 25;
let userNum = Number(prompt("Enter your Number :"));
while (guessNumber !== userNum) {
  userNum = Number(prompt("You are entered wront no. Try Again."));
}
console.log("Cong You enterd right no");
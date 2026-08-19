console.log("Hello Player! Let's play Rock Paper Scissors?"); 

let humanScore = 0
let computerScore = 0


function getRandomChoice(max) {
    return Math.floor(Math.random() * max);
}

function getComputerChoice() {
    const choices = ["Rock", "Paper", "Scissors"];
    return choices[getRandomChoice(choices.length)];
}

function getHumanChoice() {
    const humanChoices = prompt("Enter: Rock, Paper, or Scissors:");
    return humanChoices.charAt(0).toUpperCase() + humanChoices.slice(1).toLowerCase();
}

function playRound(humanChoices, computerChoice) {
 if (humanChoices === computerChoice) {
    return ("It is a tie!!");
 }

 if ((humanChoices === "Rock" && computerChoice === "Scissors") ||
     (humanChoices === "Scissors" && computerChoice === "Paper")||
     (humanChoices === "Paper" && computerChoice === "Rock")) {

    humanScore++;
    return `You Won! ${humanChoices} beats ${computerChoice}.`;
 }

 else { 
    computerScore++;
    return `Computer won! ${computerChoice} beats ${humanChoices}.`;
 }
}

function playGame(rounds) {
for ( let i = 0; i < rounds; i++) {
    const computerSelection = getComputerChoice();
    const humanSelection = getHumanChoice();

    console.log(`Round, ${i + 1}:`);
    console.log(playRound(humanSelection, computerSelection))
}   
    console.log(`Your final score: ${humanScore}, Computer: ${computerScore}`);
}

playGame(5)
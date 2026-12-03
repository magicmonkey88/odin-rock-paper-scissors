// Display "Hello World"
console.log("Hello World");

/// Create a function named getComputerChoice
// Generate a random number
// If the number is less than one-third
// Return "Rock"
// Otherwise, if the number is less than two-thirds
// Return "Paper"
// Otherwise
// Return "Scissors"
const getComputerChoice = () => {
  const randomNumber = Math.random();

  switch (true) {
    case randomNumber < 1 / 3:
      choice = "Rock";
      break;
    case randomNumber < 2 / 3:
      choice = "Paper";
      break;
    default:
      choice = "Scissors";
  }

  return choice;
};

// Display Computer Choice of "Rock", "Paper", or "Scissors"
console.log(getComputerChoice());

// Create a function named getHumanChoice
// Prompt User input of "Rock", "Paper", or "Scissors"
const getHumanChoice = () => {
  return prompt("Type Rock, Paper, or Scissors.");
};

// Display Human Choice of "Rock", "Paper", or "Scissors"
console.log(getHumanChoice());

// Declare a variable named humanScore and initialise it to 0
// Declare a variable named computerScore and initialise it to 0
let humanScore = 0;
let computerScore = 0;

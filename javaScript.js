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

console.log(getComputerChoice());

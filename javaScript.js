// Create a function named getComputerChoice
//  Generate a random number
//  If the number is less than one-third
//    Return "rock"
//  Otherwise, if the number is less than two-thirds
//    Return "paper"
//  Otherwise
//    Return "scissors"
const getComputerChoice = () => {
  const randomNumber = Math.random();
  let choice;

  switch (true) {
    case randomNumber < 1 / 3:
      choice = "rock";
      break;
    case randomNumber < 2 / 3:
      choice = "paper";
      break;
    default:
      choice = "scissors";
  }

  return choice;
};

// Create a function named getHumanChoice
//  Accept a round number as a parameter
//  Prompt the human for their choice and display the round number
//  Return the human's choice
const getHumanChoice = (round) => {
  return prompt(`Round ${round + 1}: Type Rock, Paper, or Scissors.`);
};

// Create a function named playGame
//  Declare humanScore and initialise it to 0
//  Declare computerScore and initialise it to 0
//  Create a function named playRound
//    Accept humanChoice and computerChoice as parameters
//    Convert humanChoice to lowercase
//    Determine the round winner
//    Increment the winner's score if the round is not a tie
//    Display the round result
//  Repeat five times
//    Get the human's choice
//    Get the computer's choice
//    Play a round
//  Compare humanScore and computerScore
//  Determine the overall winner
//  Display the final result and scores
const playGame = () => {
  let humanScore = 0;
  let computerScore = 0;
  const playRound = (humanChoice, computerChoice) => {
    const humanChoiceLowered = humanChoice.toLowerCase();
    let result;

    switch (true) {
      case humanChoiceLowered === computerChoice:
        result = "It's a tie!";
        break;
      case humanChoiceLowered === "rock" && computerChoice === "scissors":
      case humanChoiceLowered === "paper" && computerChoice === "rock":
      case humanChoiceLowered === "scissors" && computerChoice === "paper":
        result = `You win! ${humanChoiceLowered} beats ${computerChoice}!`;
        humanScore++;
        break;
      default:
        result = `You lose! ${computerChoice} beats ${humanChoiceLowered}.`;
        computerScore++;
    }

    console.log(result);
  };

  for (let round = 0; round < 5; round++) {
    const humanSelection = getHumanChoice(round);
    const computerSelection = getComputerChoice();

    playRound(humanSelection, computerSelection);
  }
  let finalResult;

  switch (true) {
    case humanScore > computerScore:
      finalResult = "You Win!";
      break;
    case humanScore < computerScore:
      finalResult = "You Lose!";
      break;
    default:
      finalResult = "It's a Tie!";
  }

  const finalScore = `${finalResult}\nYou: ${humanScore}\nComputer: ${computerScore}`;

  alert(finalScore);
  console.log(finalScore);
};

// Call playGame
playGame();

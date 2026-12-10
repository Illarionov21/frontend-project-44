#!/usr/bin/env node

import readlineSync from "readline-sync";

const brainEven = () => {
  console.log("Welcome to the Brain Games!");

  const writeName = readlineSync.question("May I have your name? ");

  console.log(`Hello, ${writeName}!`);

  console.log('Answer "yes" if the number is even, otherwise answer "no".');

  for (let i = 1; i <= 3; i++) {
    const randomNumber = Math.floor(Math.random() * 100) + 1;
    console.log(`Question: ${randomNumber}`);
    const answer = readlineSync.question(`You answer: `);
    const correctAnswer = randomNumber % 2 === 0 ? "yes" : "no";
    const isCorrect =
      (randomNumber % 2 === 0 && answer.toLowerCase() === "yes") ||
      (randomNumber % 2 !== 0 && answer.toLowerCase() === "no");
    isCorrect
      ? console.log("Correct!")
      : console.log(
          `${answer} is the wrong answer ;(. The correct answer was ${correctAnswer}. Let's try again, ${writeName}`,
        );
    if (!isCorrect) {
      return;
    }
  }
  console.log(`Congratulations, ${writeName}`);
};

export { brainEven };

brainEven();

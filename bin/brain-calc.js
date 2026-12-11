#!/usr/bin/env node

import readlineSync from "readline-sync";
import { getQuestionAndAnswer } from '../games/calc.js';
import { playGame } from '../src/index.js';

const brainCalc = () => {
  console.log("Welcome to the Brain Games!");

  const writeName = readlineSync.question("May I have your name? ");

  console.log(`Hello, ${writeName}!`);

  console.log('What is the result of the expression?');

  playGame(getQuestionAndAnswer, writeName);

};

export { brainCalc };

brainCalc();
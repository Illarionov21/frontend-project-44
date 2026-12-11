#!/usr/bin/env node

import readlineSync from "readline-sync";
import { getQuestionAndAnswer } from '../games/even.js';
import { playGame } from '../src/index.js';

const brainEven = () => {
  console.log("Welcome to the Brain Games!");

  const writeName = readlineSync.question("May I have your name? ");

  console.log(`Hello, ${writeName}!`);

  console.log('Answer "yes" if the number is even, otherwise answer "no".');

  playGame(getQuestionAndAnswer, writeName);

};

export { brainEven };

brainEven();

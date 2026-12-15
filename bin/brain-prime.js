#!/usr/bin/env node

import readlineSync from "readline-sync";
import { getQuestionAndAnswer } from '../games/prime.js';
import { playGame } from '../src/index.js';

const brainPrime = () => {
  console.log("Welcome to the Brain Games!");

  const writeName = readlineSync.question("May I have your name? ");

  console.log(`Hello, ${writeName}!`);

  console.log('Answer "yes" if given number is prime. Otherwise answer "no".');

  playGame(getQuestionAndAnswer, writeName);

};

export { brainPrime };

brainPrime();
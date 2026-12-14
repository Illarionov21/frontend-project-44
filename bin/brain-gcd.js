#!/usr/bin/env node

import readlineSync from "readline-sync";
import { getQuestionAndAnswer } from '../games/gcd.js';
import { playGame } from '../src/index.js';

const brainGcd = () => {
  console.log("Welcome to the Brain Games!");

  const writeName = readlineSync.question("May I have your name? ");

  console.log(`Hello, ${writeName}!`);

  console.log('Find the greatest common divisor of given numbers.');

  playGame(getQuestionAndAnswer, writeName);

};

export { brainGcd };

brainGcd();
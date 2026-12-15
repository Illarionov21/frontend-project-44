#!/usr/bin/env node

import readlineSync from "readline-sync";
import { getQuestionAndAnswer } from '../games/progression.js';
import { playGame } from '../src/index.js';

const brainProgression = () => {
  console.log("Welcome to the Brain Games!");

  const writeName = readlineSync.question("May I have your name? ");

  console.log(`Hello, ${writeName}!`);

  console.log('What number is missing in the progression?');

  playGame(getQuestionAndAnswer, writeName);

};

export { brainProgression };

brainProgression();
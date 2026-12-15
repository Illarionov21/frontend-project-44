import readlineSync from "readline-sync";

const playGame = (generateRound, writeName) => {
    for (let i = 1; i <= 3; i++) {
        const round = generateRound();
        const { question, correctAnswer } = round;
        console.log(`Question: ${question}`);
        const answer = readlineSync.question('Your answer: ');
        const isCorrect = String(answer).toLowerCase() === String(correctAnswer).toLowerCase();
        isCorrect ? console.log("Correct!") : console.log(`'${answer}' is the wrong answer ;(. The correct answer was '${correctAnswer}'. \nLet's try again, ${writeName}!`);
        if (!isCorrect) {
            return;
        }
    }
    console.log(`Congratulations, ${writeName}!`);
}

export { playGame };
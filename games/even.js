const getQuestionAndAnswer = () => {
    const randomNumber = Math.floor(Math.random() * 100) + 1;
    const correctAnswer = randomNumber % 2 === 0 ? "yes" : "no";
    return {
        question: randomNumber,
        correctAnswer: correctAnswer,
    }
}

export { getQuestionAndAnswer };
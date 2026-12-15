const numberIsPrime = (number) => {
    if (number < 2) {
        return false;
    } 

    for (let i = 2; i < number - 1; i++) {
        if (number % i === 0) {
            return false;
        }
    }

    return true;
}

const getQuestionAndAnswer = () => {
    const randomNumber = Math.floor(Math.random() * 100) + 1;
    const answer = numberIsPrime(randomNumber);
    const correctAnswer = answer ? "yes" : "no";
    
    const question = randomNumber;

    return {
        question: question,
        correctAnswer: correctAnswer,
    }
}

export { getQuestionAndAnswer, numberIsPrime };
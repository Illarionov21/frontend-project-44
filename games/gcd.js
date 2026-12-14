const gcd = (a, b) => {
    while (b !== 0) {
        const temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

const getQuestionAndAnswer = () => {
    const randomNumber1 = Math.floor(Math.random() * 100) + 1;
    const randomNumber2 = Math.floor(Math.random() * 100) + 1;

    const result = gcd(randomNumber1, randomNumber2);

    return {
        question: `${randomNumber1} ${randomNumber2}`,
        correctAnswer: result,
    }
}

export { getQuestionAndAnswer, gcd };
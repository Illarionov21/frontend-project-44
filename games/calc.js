const getQuestionAndAnswer = () => {
    const operatorArray = ['+', '-', '*'];
    const getRandomOperatorIndex = Math.floor(Math.random() * operatorArray.length);
    const randomOperator = operatorArray[getRandomOperatorIndex];
    const randomNumber1 = Math.floor(Math.random() * 100) + 1;
    const randomNumber2 = Math.floor(Math.random() * 100) + 1;
    let result;
    switch (randomOperator) {
        case '+':
            result = randomNumber1 + randomNumber2;
            break;
        case '-':
            result = randomNumber1 - randomNumber2;
            break;
        case '*':
            result = randomNumber1 * randomNumber2;
            break;
    }
    return {
        question: `${randomNumber1} ${randomOperator} ${randomNumber2}`,
        correctAnswer: result,
    }
}

export { getQuestionAndAnswer };
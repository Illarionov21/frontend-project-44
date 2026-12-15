const generateProgression = (start, step, length) => {
    const progression = [];
    for (let i = 0; i < length; i++) {
        const currentElement = start + i * step;
        progression.push(currentElement);
    }
    return progression;
}

const getQuestionAndAnswer = () => {
    const start = Math.floor(Math.random() * 100) + 1;
    const step = Math.floor(Math.random() * (7 - 2 + 1)) + 2;
    const length = Math.floor(Math.random() * (10 - 5 + 1)) + 5;
    const progression = generateProgression(start, step, length);
    const hiddenIndex = Math.floor(Math.random() * progression.length);
    const correctAnswer = progression[hiddenIndex];
    progression[hiddenIndex] = "..";
    const question = progression.join(" ");

    return {
        question: question,
        correctAnswer: correctAnswer,
    }
}

export { getQuestionAndAnswer, generateProgression };
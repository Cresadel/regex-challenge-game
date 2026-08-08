// ==========================================
// REGEX CHALLENGE GAME
// ==========================================


// ==========================================
// CHALLENGES
// ==========================================

const challenges = [

    {
        regex: "^[a-z]+$",

        pattern: /^[a-z]+$/,

        description:
            "Only lowercase letters are allowed.",

        correctExample:
            "hello",

        correctExplanation:
            "The answer is correct because it contains only lowercase letters from a to z.",

        wrongExplanation:
            "Your answer is invalid because this pattern only accepts lowercase letters. Numbers, uppercase letters, spaces, and special characters are not allowed."
    },


    {
        regex: "^[A-Z]+$",

        pattern: /^[A-Z]+$/,

        description:
            "Only uppercase letters are allowed.",

        correctExample:
            "HELLO",

        correctExplanation:
            "The answer is correct because all characters are uppercase letters from A to Z.",

        wrongExplanation:
            "Your answer is invalid because this pattern only accepts uppercase letters. Lowercase letters, numbers, spaces, and special characters are not allowed."
    },


    {
        regex: "^[0-9]+$",

        pattern: /^[0-9]+$/,

        description:
            "Only numbers are allowed.",

        correctExample:
            "12345",

        correctExplanation:
            "The answer is correct because it contains only digits from 0 to 9.",

        wrongExplanation:
            "Your answer is invalid because this pattern only accepts numbers from 0 to 9. Letters, spaces, and special characters are not allowed."
    },


    {
        regex: "^[a-zA-Z]+$",

        pattern: /^[a-zA-Z]+$/,

        description:
            "Only letters are allowed.",

        correctExample:
            "Hello",

        correctExplanation:
            "The answer is correct because it contains only uppercase and lowercase letters.",

        wrongExplanation:
            "Your answer is invalid because this pattern accepts letters only. Numbers, spaces, and special characters are not allowed."
    },


    {
        regex: "^[a-zA-Z0-9]+$",

        pattern: /^[a-zA-Z0-9]+$/,

        description:
            "Only letters and numbers are allowed.",

        correctExample:
            "Hello123",

        correctExplanation:
            "The answer is correct because it contains only letters and numbers. There are no spaces or special characters.",

        wrongExplanation:
            "Your answer is invalid because this pattern only accepts letters and numbers. Spaces and special characters are not allowed."
    },


    {
        regex: "^[0-9]{4}$",

        pattern: /^[0-9]{4}$/,

        description:
            "Enter exactly 4 numbers.",

        correctExample:
            "1234",

        correctExplanation:
            "The answer is correct because it contains exactly four digits.",

        wrongExplanation:
            "Your answer is invalid because the pattern requires exactly 4 numbers. For example, 1234 is correct, but 123 or 12345 is incorrect."
    },


    {
        regex: "^[A-Z][a-z]+$",

        pattern: /^[A-Z][a-z]+$/,

        description:
            "First letter must be uppercase, followed by lowercase letters.",

        correctExample:
            "Hello",

        correctExplanation:
            "The answer is correct because the first letter H is uppercase and all following letters are lowercase.",

        wrongExplanation:
            "Your answer is invalid because the first character must be uppercase and the remaining characters must be lowercase letters. For example, Hello is correct."
    },


    {
        regex: "^[a-z]{5}$",

        pattern: /^[a-z]{5}$/,

        description:
            "Enter exactly 5 lowercase letters.",

        correctExample:
            "hello",

        correctExplanation:
            "The answer is correct because it contains exactly five lowercase letters.",

        wrongExplanation:
            "Your answer is invalid because the pattern requires exactly 5 lowercase letters. For example, hello is correct, while Hello or helloo is incorrect."
    },


    {
        regex: "^[0-9]{3}-[0-9]{3}$",

        pattern: /^[0-9]{3}-[0-9]{3}$/,

        description:
            "Format must be 123-456.",

        correctExample:
            "123-456",

        correctExplanation:
            "The answer is correct because it contains three numbers, followed by a hyphen, followed by three more numbers.",

        wrongExplanation:
            "Your answer is invalid because the pattern requires exactly 3 digits, a hyphen (-), and another 3 digits. For example, 123-456 is correct."
    },


    {
        regex: "^[A-Za-z]+ [A-Za-z]+$",

        pattern: /^[A-Za-z]+ [A-Za-z]+$/,

        description:
            "Enter two words separated by a space.",

        correctExample:
            "John Doe",

        correctExplanation:
            "The answer is correct because it contains two words made of letters with exactly one space between them.",

        wrongExplanation:
            "Your answer is invalid because the pattern requires two words separated by a space. For example, John Doe is correct."
    }

];


// ==========================================
// GAME VARIABLES
// ==========================================

let currentChallenge = 0;

let score = 0;

let timeRemaining = 30;

let timerInterval = null;

let shuffledChallenges = [];

let correctCount = 0;

let wrongCount = 0;


// ==========================================
// HTML ELEMENTS
// ==========================================

const welcomeScreen =
    document.getElementById("welcome-screen");


const gameScreen =
    document.getElementById("game-screen");


const endScreen =
    document.getElementById("end-screen");


const startButton =
    document.getElementById("start-btn");


const submitButton =
    document.getElementById("submit-btn");


const nextButton =
    document.getElementById("next-btn");


const restartButton =
    document.getElementById("restart-btn");


const regexDisplay =
    document.getElementById("regex-display");


const regexDescription =
    document.getElementById("regex-description");


const answerInput =
    document.getElementById("answer-input");


const feedback =
    document.getElementById("feedback");


const explanation =
    document.getElementById("explanation");


const wrongReason =
    document.getElementById("wrong-reason");


const correctExample =
    document.getElementById("correct-example");


const correctExplanation =
    document.getElementById("correct-explanation");


const scoreDisplay =
    document.getElementById("score");


const timerDisplay =
    document.getElementById("timer");


const challengeNumber =
    document.getElementById("challenge-number");


const timerBar =
    document.getElementById("timer-bar");


const finalScore =
    document.getElementById("final-score");


const finalMessage =
    document.getElementById("final-message");


const correctCountDisplay =
    document.getElementById("correct-count");


const wrongCountDisplay =
    document.getElementById("wrong-count");


const totalChallengesDisplay =
    document.getElementById("total-challenges");


// ==========================================
// START GAME
// ==========================================

startButton.addEventListener(
    "click",
    startGame
);


function startGame() {

    clearInterval(timerInterval);


    score = 0;

    currentChallenge = 0;

    correctCount = 0;

    wrongCount = 0;


    scoreDisplay.textContent =
        score;


    // Copy the challenges

    shuffledChallenges =
        [...challenges];


    // Randomize

    shuffleChallenges();


    welcomeScreen.classList.add(
        "hidden"
    );


    endScreen.classList.add(
        "hidden"
    );


    gameScreen.classList.remove(
        "hidden"
    );


    showChallenge();
}


// ==========================================
// SHUFFLE
// ==========================================

function shuffleChallenges() {

    for (
        let i = shuffledChallenges.length - 1;
        i > 0;
        i--
    ) {

        const randomIndex =
            Math.floor(
                Math.random() * (i + 1)
            );


        const temp =
            shuffledChallenges[i];


        shuffledChallenges[i] =
            shuffledChallenges[randomIndex];


        shuffledChallenges[randomIndex] =
            temp;
    }
}


// ==========================================
// SHOW CHALLENGE
// ==========================================

function showChallenge() {

    clearInterval(timerInterval);


    // Reset timer

    timeRemaining = 30;


    timerDisplay.textContent =
        timeRemaining;


    timerBar.style.width =
        "100%";


    timerBar.classList.remove(
        "timer-warning"
    );


    timerBar.classList.remove(
        "timer-danger"
    );


    // Reset feedback

    feedback.textContent = "";


    feedback.className =
        "feedback";


    // Hide explanation

    explanation.classList.add(
        "hidden"
    );


    explanation.classList.remove(
        "correct-box"
    );


    // Hide next button

    nextButton.classList.add(
        "hidden"
    );


    nextButton.classList.remove(
        "wrong-next"
    );


    // Enable input

    answerInput.value = "";

    answerInput.disabled = false;


    submitButton.disabled = false;


    // Current challenge

    const challenge =
        shuffledChallenges[
            currentChallenge
        ];


    // Display regex
    // NOTE:
    // The displayed regex has NO / / characters.

    regexDisplay.textContent =
        challenge.regex;


    // Display description

    regexDescription.textContent =
        challenge.description;


    // Challenge number

    challengeNumber.textContent =
        `${currentChallenge + 1} / ${shuffledChallenges.length}`;


    // Focus input

    answerInput.focus();


    // Start timer

    startTimer();
}


// ==========================================
// TIMER
// ==========================================

function startTimer() {

    timerInterval =
        setInterval(function () {

            timeRemaining--;


            timerDisplay.textContent =
                timeRemaining;


            const percentage =
                (timeRemaining / 30) * 100;


            timerBar.style.width =
                percentage + "%";


            // Warning

            if (
                timeRemaining <= 10 &&
                timeRemaining > 5
            ) {

                timerBar.classList.add(
                    "timer-warning"
                );

            }


            // Danger

            if (
                timeRemaining <= 5
            ) {

                timerBar.classList.remove(
                    "timer-warning"
                );


                timerBar.classList.add(
                    "timer-danger"
                );

            }


            // Time is finished

            if (
                timeRemaining <= 0
            ) {

                clearInterval(
                    timerInterval
                );


                handleTimeUp();

            }

        }, 1000);
}


// ==========================================
// TIME UP
// ==========================================

function handleTimeUp() {

    const challenge =
        shuffledChallenges[
            currentChallenge
        ];


    wrongCount++;


    answerInput.disabled = true;


    submitButton.disabled = true;


    feedback.textContent =
        "Time's up! 0 points for this challenge.";


    feedback.className =
        "feedback wrong";


    showExplanation(
        challenge,
        "Your answer was not completed within the 30-second time limit."
    );


    nextButton.classList.remove(
        "hidden"
    );


    nextButton.classList.add(
        "wrong-next"
    );
}


// ==========================================
// SUBMIT ANSWER
// ==========================================

submitButton.addEventListener(
    "click",
    checkAnswer
);


// ==========================================
// ENTER KEY
// ==========================================

answerInput.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "Enter"
        ) {

            checkAnswer();

        }

    }
);


// ==========================================
// CHECK ANSWER
// ==========================================

function checkAnswer() {

    // Prevent multiple submissions

    if (
        answerInput.disabled
    ) {

        return;

    }


    const userAnswer =
        answerInput.value;


    const challenge =
        shuffledChallenges[
            currentChallenge
        ];


    // Test regex

    const isCorrect =
        challenge.pattern.test(
            userAnswer
        );


    // ==================================
    // CORRECT
    // ==================================

    if (isCorrect) {

        clearInterval(
            timerInterval
        );


        correctCount++;


        // Calculate points

        const points =
            calculatePoints(
                timeRemaining
            );


        score += points;


        scoreDisplay.textContent =
            score;


        feedback.textContent =
            `Correct! +${points} points. You had ${timeRemaining} seconds remaining.`;


        feedback.className =
            "feedback correct";


        answerInput.disabled = true;


        submitButton.disabled = true;


        showCorrectExplanation(
            challenge
        );


        nextButton.classList.remove(
            "hidden"
        );


        nextButton.classList.remove(
            "wrong-next"
        );

    }


    // ==================================
    // WRONG
    // ==================================

    else {

        clearInterval(
            timerInterval
        );


        wrongCount++;


        feedback.textContent =
            "Incorrect! 0 points for this challenge.";


        feedback.className =
            "feedback wrong";


        answerInput.disabled = true;


        submitButton.disabled = true;


        const reason =
            getWrongReason(
                userAnswer,
                challenge
            );


        showExplanation(
            challenge,
            reason
        );


        nextButton.classList.remove(
            "hidden"
        );


        nextButton.classList.add(
            "wrong-next"
        );

    }
}


// ==========================================
// CALCULATE POINTS
// ==========================================

function calculatePoints(
    secondsLeft
) {

    /*
        POINT SYSTEM

        30 - 28 seconds = 10 points
        27 - 25 seconds = 9 points
        24 - 22 seconds = 8 points
        21 - 19 seconds = 7 points
        18 - 16 seconds = 6 points
        15 - 13 seconds = 5 points
        12 - 10 seconds = 4 points
         9 -  7 seconds = 3 points
         6 -  4 seconds = 2 points
         3 -  1 seconds = 1 point
         0 seconds       = 0 points
    */


    if (
        secondsLeft <= 0
    ) {

        return 0;

    }


    let points =
        Math.ceil(
            secondsLeft / 3
        );


    if (
        points > 10
    ) {

        points = 10;

    }


    if (
        points < 1
    ) {

        points = 1;

    }


    return points;
}


// ==========================================
// WRONG ANSWER REASON
// ==========================================

function getWrongReason(
    userAnswer,
    challenge
) {

    if (
        userAnswer.trim() === ""
    ) {

        return (
            "Your answer is invalid because you did not enter anything. " +
            "You need to type a string that matches the displayed regular expression."
        );

    }


    return challenge.wrongExplanation;
}


// ==========================================
// SHOW CORRECT EXPLANATION
// ==========================================

function showCorrectExplanation(
    challenge
) {

    explanation.classList.remove(
        "hidden"
    );


    explanation.classList.add(
        "correct-box"
    );


    wrongReason.textContent =
        "Your answer matches the regular expression correctly.";


    correctExample.textContent =
        challenge.correctExample;


    correctExplanation.textContent =
        challenge.correctExplanation;
}


// ==========================================
// SHOW WRONG EXPLANATION
// ==========================================

function showExplanation(
    challenge,
    reason
) {

    explanation.classList.remove(
        "hidden"
    );


    explanation.classList.remove(
        "correct-box"
    );


    wrongReason.textContent =
        reason;


    correctExample.textContent =
        challenge.correctExample;


    correctExplanation.textContent =
        challenge.correctExplanation;
}


// ==========================================
// NEXT CHALLENGE
// ==========================================

nextButton.addEventListener(
    "click",
    nextChallenge
);


function nextChallenge() {

    clearInterval(
        timerInterval
    );


    currentChallenge++;


    // More challenges?

    if (
        currentChallenge <
        shuffledChallenges.length
    ) {

        showChallenge();

    }


    // Game finished

    else {

        endGame();

    }
}


// ==========================================
// END GAME
// ==========================================

function endGame() {

    clearInterval(
        timerInterval
    );


    gameScreen.classList.add(
        "hidden"
    );


    endScreen.classList.remove(
        "hidden"
    );


    // Final score

    finalScore.textContent =
        score;


    // Statistics

    correctCountDisplay.textContent =
        correctCount;


    wrongCountDisplay.textContent =
        wrongCount;


    totalChallengesDisplay.textContent =
        shuffledChallenges.length;


    // Final message

    if (
        score >= 90
    ) {

        finalMessage.textContent =
            "Excellent! You are very fast and accurate with regular expressions.";

    }


    else if (
        score >= 75
    ) {

        finalMessage.textContent =
            "Great job! You have a strong understanding of regular expressions.";

    }


    else if (
        score >= 50
    ) {

        finalMessage.textContent =
            "Good effort! Keep practicing and try to answer faster.";

    }


    else {

        finalMessage.textContent =
            "Keep practicing! Review the explanations and try again.";

    }
}


// ==========================================
// RESTART
// ==========================================

restartButton.addEventListener(
    "click",
    function () {

        clearInterval(
            timerInterval
        );


        endScreen.classList.add(
            "hidden"
        );


        welcomeScreen.classList.remove(
            "hidden"
        );

    }
);
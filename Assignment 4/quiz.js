// ========================================
//          JAVASCRIPT QUIZ GAME
// ========================================

// Array of quiz questions
const quizQuestions = [
    {
        question: "What does HTML stand for?",
        options: [
            "A. Hyper Text Markup Language",
            "B. High Text Machine Language",
            "C. Hyper Tool Multi Language",
            "D. Home Text Markup Language"
        ],
        answer: "a",
        hint: "It is the standard language used to structure web pages."
    },
    {
        question: "Which language is used for styling web pages?",
        options: [
            "A. Python",
            "B. CSS",
            "C. Java",
            "D. C++"
        ],
        answer: "b",
        hint: "It controls colors, fonts, spacing and layout."
    },
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        options: [
            "A. int",
            "B. string",
            "C. let",
            "D. define"
        ],
        answer: "c",
        hint: "It allows you to declare a block-scoped variable."
    },
    {
        question: "Which symbol is used for single-line comments in JavaScript?",
        options: [
            "A. <!-- -->",
            "B. //",
            "C. **",
            "D. ##"
        ],
        answer: "b",
        hint: "It consists of two forward slashes."
    },
    {
        question: "Which method converts a string to lowercase?",
        options: [
            "A. toUpperCase()",
            "B. convert()",
            "C. toLowerCase()",
            "D. lower()"
        ],
        answer: "c",
        hint: "The method name begins with 'to' and ends with 'Case'."
    },
    {
        question: "Which function displays a popup message?",
        options: [
            "A. prompt()",
            "B. alert()",
            "C. print()",
            "D. console.log()"
        ],
        answer: "b",
        hint: "It displays a message in a popup box."
    },
    {
        question: "Which loop is used to repeat code a specific number of times?",
        options: [
            "A. for loop",
            "B. switch",
            "C. if statement",
            "D. break"
        ],
        answer: "a",
        hint: "It commonly uses initialization, condition and update."
    },
    {
        question: "Which operator is used for strict equality in JavaScript?",
        options: [
            "A. =",
            "B. ==",
            "C. ===",
            "D. !="
        ],
        answer: "c",
        hint: "It checks both value and data type."
    },
    {
        question: "Which array method adds an element at the end?",
        options: [
            "A. pop()",
            "B. push()",
            "C. shift()",
            "D. remove()"
        ],
        answer: "b",
        hint: "It pushes a new element onto the array."
    },
    {
        question: "Which keyword is used to define a function?",
        options: [
            "A. function",
            "B. method",
            "C. def",
            "D. create"
        ],
        answer: "a",
        hint: "It is followed by the function name."
    },
    {
        question: "Which object is used to access browser storage?",
        options: [
            "A. session",
            "B. browser",
            "C. localStorage",
            "D. storageData"
        ],
        answer: "c",
        hint: "It stores data in the browser even after closing the tab."
    },
    {
        question: "Which command displays output in the browser console?",
        options: [
            "A. alert()",
            "B. prompt()",
            "C. console.log()",
            "D. document.write()"
        ],
        answer: "c",
        hint: "It uses the console object and a logging method."
    }
];


// ========================================
//       FUNCTION TO SHUFFLE QUESTIONS
// ========================================

function shuffleQuestions(array) {

    let shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {

        let j = Math.floor(Math.random() * (i + 1));

        // Swap questions randomly
        [shuffled[i], shuffled[j]] =
        [shuffled[j], shuffled[i]];
    }

    return shuffled;
}


// ========================================
//             RUN QUIZ FUNCTION
// ========================================

function runQuiz() {

    let score = 0;
    let timeLimit = 15;

    // Randomize question order for every game
    let shuffledQuestions = shuffleQuestions(quizQuestions);

    alert(
        "Welcome to JavaScript Quiz Game!\n\n" +
        "Total Questions: " + shuffledQuestions.length +
        "\nTime per Question: " + timeLimit + " seconds" +
        "\n\nChoose the correct option: A, B, C or D."
    );

    // Loop through shuffled questions
    for (let i = 0; i < shuffledQuestions.length; i++) {

        let question = shuffledQuestions[i];
        let userAnswer = null;
        let startTime = Date.now();

        // Ask the question
        while (true) {

            let elapsedTime = Math.floor(
                (Date.now() - startTime) / 1000
            );

            let timeLeft = timeLimit - elapsedTime;

            // Check time limit
            if (timeLeft <= 0) {
                break;
            }

            let response = prompt(
                "Question " + (i + 1) + " of " +
                shuffledQuestions.length + "\n\n" +
                question.question + "\n\n" +
                question.options.join("\n") +
                "\n\nTime Left: " + timeLeft +
                " seconds\n\nEnter A, B, C or D:"
            );

            // Handle cancellation
            if (response === null) {
                alert("Quiz cancelled!");
                return;
            }

            userAnswer = response.toLowerCase().trim();

            // Validate input
            if (["a", "b", "c", "d"].includes(userAnswer)) {
                break;
            }

            alert("Invalid option! Please enter A, B, C or D.");
        }


        // ========================================
        //             CHECK ANSWER
        // ========================================

        let elapsedTime = Math.floor(
            (Date.now() - startTime) / 1000
        );

        if (elapsedTime >= timeLimit) {

            alert(
                "Time's Up!\n\n" +
                "Correct Answer: " + question.answer.toUpperCase() +
                "\nHint: " + question.hint
            );

        }

        else if (userAnswer === question.answer) {

            score++;

            alert("Correct Answer! Excellent work!");

        }

        else {

            alert(
                "Wrong Answer!\n\n" +
                "Correct Answer: " + question.answer.toUpperCase() +
                "\nHint: " + question.hint
            );
        }
    }


    // ========================================
    //           CALCULATE FINAL SCORE
    // ========================================

    let totalQuestions = shuffledQuestions.length;

    let percentage = (score / totalQuestions) * 100;

    let performanceMessage;

    if (percentage >= 80) {
        performanceMessage = "Excellent! You are a JavaScript star!";
    }
    else if (percentage >= 60) {
        performanceMessage = "Good job! Keep practicing!";
    }
    else if (percentage >= 40) {
        performanceMessage = "Nice attempt! You can improve!";
    }
    else {
        performanceMessage = "Keep learning! Practice makes perfect!";
    }


    // ========================================
    //             SAVE HIGH SCORE
    // ========================================

    let previousHighScore = Number(
        localStorage.getItem("quizHighScore")
    ) || 0;

    let newHighScore = false;

    if (score > previousHighScore) {

        localStorage.setItem("quizHighScore", score);

        newHighScore = true;
    }

    let highScore = Math.max(score, previousHighScore);


    // ========================================
    //            DISPLAY FINAL RESULT
    // ========================================

    alert(
        "QUIZ COMPLETED!\n\n" +
        "Your Score: " + score + " / " + totalQuestions +
        "\nPercentage: " + percentage.toFixed(2) + "%" +
        "\nHigh Score: " + highScore +
        (newHighScore ? "\n\nCongratulations! New High Score!" : "") +
        "\n\n" + performanceMessage
    );

    console.log("===== QUIZ RESULT =====");
    console.log("Your Score:", score);
    console.log("Total Questions:", totalQuestions);
    console.log("Percentage:", percentage.toFixed(2) + "%");
    console.log("High Score:", highScore);
    console.log(performanceMessage);


    // ========================================
    //              RESTART OPTION
    // ========================================

    let restart = confirm(
        "Would you like to play again?\n\n" +
        "The questions will appear in a new random order!"
    );

    if (restart) {

        runQuiz();

    } else {

        alert("Thank you for playing the JavaScript Quiz Game!");
    }

}


// ========================================
//              START THE GAME
// ========================================

runQuiz();


document.addEventListener("DOMContentLoaded", function () {

    // 15 QUIZ QUESTIONS

    const questions = [
        {
            question: "Which language is used for web page structure?",
            options: ["Python", "HTML", "Java", "C++"],
            answer: "HTML"
        },
        {
            question: "Which language is used for styling web pages?",
            options: ["CSS", "Python", "C", "SQL"],
            answer: "CSS"
        },
        {
            question: "Which language makes web pages interactive?",
            options: ["HTML", "SQL", "JavaScript", "XML"],
            answer: "JavaScript"
        },
        {
            question: "Which company developed JavaScript?",
            options: ["Microsoft", "Netscape", "Google", "Apple"],
            answer: "Netscape"
        },
        {
            question: "Which HTML tag creates a hyperlink?",
            options: ["<p>", "<img>", "<a>", "<h1>"],
            answer: "<a>"
        },
        {
            question: "Which symbol is used for single-line comments in JavaScript?",
            options: ["//", "#", "<!--", "**"],
            answer: "//"
        },
        {
            question: "Which keyword declares a variable in JavaScript?",
            options: ["int", "var", "define", "string"],
            answer: "var"
        },
        {
            question: "Which HTML tag displays an image?",
            options: ["<image>", "<picture>", "<img>", "<src>"],
            answer: "<img>"
        },
        {
            question: "Which CSS property changes text color?",
            options: ["background", "font-size", "color", "border"],
            answer: "color"
        },
        {
            question: "Which method displays a message in the browser console?",
            options: ["console.log()", "print()", "display()", "show()"],
            answer: "console.log()"
        },
        {
            question: "Which HTML tag creates an unordered list?",
            options: ["<ol>", "<ul>", "<li>", "<list>"],
            answer: "<ul>"
        },
        {
            question: "Which operator checks strict equality in JavaScript?",
            options: ["=", "==", "===", "!="],
            answer: "==="
        },
        {
            question: "Which CSS property makes corners rounded?",
            options: ["border-style", "border-radius", "padding", "margin"],
            answer: "border-radius"
        },
        {
            question: "Which JavaScript method selects an element by its ID?",
            options: [
                "getElementById()",
                "getElementsByClass()",
                "queryAll()",
                "selectId()"
            ],
            answer: "getElementById()"
        },
        {
            question: "Which HTML element creates a button?",
            options: ["<input>", "<click>", "<button>", "<btn>"],
            answer: "<button>"
        }
    ];


    // VARIABLES

    let currentQuestion = 0;
    let score = 0;
    let selectedAnswer = "";
    let userName = "";


    // HTML ELEMENTS

    const loginPage = document.getElementById("login");
    const quizPage = document.getElementById("quiz");
    const resultPage = document.getElementById("result");

    const usernameInput = document.getElementById("username");
    const emailInput = document.getElementById("email");

    const welcomeElement = document.getElementById("welcome");
    const questionElement = document.getElementById("question");
    const optionsElement = document.getElementById("options");
    const progressElement = document.getElementById("progress");
    const progressFill = document.getElementById("progressFill");

    const nextBtn = document.getElementById("nextBtn");

    const scoreElement = document.getElementById("score");
    const messageElement = document.getElementById("message");


    // LOGIN

    document.getElementById("loginBtn").addEventListener("click", function () {

        userName = usernameInput.value.trim();

        let email = emailInput.value.trim();

        if (userName === "" || email === "") {
            alert("Please enter your name and email!");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            alert("Please enter a valid email!");
            return;
        }

        loginPage.classList.add("hidden");
        quizPage.classList.remove("hidden");

        welcomeElement.textContent = "Welcome, " + userName + "!";

        showQuestion();
    });


    // DISPLAY QUESTIONS

    function showQuestion() {

        selectedAnswer = "";

        const q = questions[currentQuestion];

        questionElement.textContent = q.question;

        progressElement.textContent =
            "Question " + (currentQuestion + 1) +
            " of " + questions.length;

        progressFill.style.width =
            ((currentQuestion + 1) / questions.length * 100) + "%";

        optionsElement.innerHTML = "";

        q.options.forEach(function (option) {

            const button = document.createElement("button");

            button.textContent = option;
            button.className = "option";
            button.type = "button";

            button.addEventListener("click", function () {

                selectedAnswer = option;

                document.querySelectorAll(".option").forEach(function (btn) {
                    btn.classList.remove("selected");
                });

                button.classList.add("selected");
            });

            optionsElement.appendChild(button);
        });

        if (currentQuestion === questions.length - 1) {
            nextBtn.textContent = "Submit Quiz";
        } else {
            nextBtn.textContent = "Next";
        }
    }


    // NEXT AND SUBMIT

    nextBtn.addEventListener("click", function () {

        if (selectedAnswer === "") {
            alert("Please select an answer before continuing!");
            return;
        }

        if (selectedAnswer === questions[currentQuestion].answer) {
            score++;
        }

        currentQuestion++;

        if (currentQuestion < questions.length) {
            showQuestion();
        } else {
            showResult();
        }
    });


    // SHOW FINAL SCORE

    function showResult() {

        quizPage.classList.add("hidden");
        resultPage.classList.remove("hidden");

        scoreElement.textContent =
            "Your Score: " + score + " / " + questions.length;

        messageElement.textContent =
            "Well done, " + userName + "! Thank you for completing the quiz.";
    }


    // RESTART QUIZ

    document.getElementById("restartBtn").addEventListener("click", function () {

        currentQuestion = 0;
        score = 0;
        selectedAnswer = "";

        resultPage.classList.add("hidden");
        quizPage.classList.remove("hidden");

        showQuestion();
    });


    // LOGOUT

    document.getElementById("logoutBtn").addEventListener("click", function () {

        currentQuestion = 0;
        score = 0;
        selectedAnswer = "";
        userName = "";

        resultPage.classList.add("hidden");
        quizPage.classList.add("hidden");
        loginPage.classList.remove("hidden");

        usernameInput.value = "";
        emailInput.value = "";
    });

});

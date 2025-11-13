let questions = [
    { question: "Which keyword is used to inherit a class in Java?", options: ["this", "super", "extends", "implement"], answer: "extends" },
    { question: "Which method is the entry point of a Java program?", options: ["start()", "main()", "run()", "init()"], answer: "main()" },
    { question: "Which of these is not a Java primitive type?", options: ["int", "float", "boolean", "String"], answer: "String" },
    { question: "Which package contains the Random class?", options: ["java.util", "java.io", "java.lang", "java.net"], answer: "java.util" },
    { question: "Which keyword is used to define a constant variable?", options: ["const", "static", "final", "constant"], answer: "final" },
    { question: "Which of these OOP concepts allows method overriding?", options: ["Encapsulation", "Inheritance", "Abstraction", "Polymorphism"], answer: "Polymorphism" },
    { question: "Which data structure does HashMap implement internally?", options: ["LinkedList", "Array", "Hash Table", "Tree"], answer: "Hash Table" },
    { question: "Which of these exceptions is checked?", options: ["NullPointerException", "IOException", "ArithmeticException", "ArrayIndexOutOfBoundsException"], answer: "IOException" },
    { question: "What is the default value of a boolean variable in Java?", options: ["0", "1", "true", "false"], answer: "false" },
    { question: "Which operator is used for object comparison?", options: ["==", "equals()", "!=", "compareTo()"], answer: "equals()" },
    { question: "Which collection class allows key-value pairs?", options: ["ArrayList", "Set", "HashMap", "Queue"], answer: "HashMap" },
    { question: "Which method is used to start a thread?", options: ["execute()", "run()", "start()", "begin()"], answer: "start()" },
    { question: "Which keyword prevents a class from being inherited?", options: ["abstract", "final", "static", "private"], answer: "final" },
    { question: "Which exception is thrown when dividing by zero in Java?", options: ["ArithmeticException", "NumberFormatException", "IllegalArgumentException", "NullPointerException"], answer: "ArithmeticException" },
    { question: "Which method can be used to find the length of a string?", options: ["getSize()", "length", "length()", "size()"], answer: "length()" },
    { question: "Which of the following is not part of OOP principles?", options: ["Encapsulation", "Polymorphism", "Composition", "Abstraction"], answer: "Composition" },
    { question: "What is the size of int data type in Java?", options: ["2 bytes", "4 bytes", "8 bytes", "16 bytes"], answer: "4 bytes" },
    { question: "Which of these keywords is used to handle exceptions?", options: ["throw", "try", "catch", "All of the above"], answer: "All of the above" },
    { question: "Which class is the parent of all classes in Java?", options: ["Base", "Object", "Main", "Parent"], answer: "Object" },
    { question: "Which of these is used to stop a thread?", options: ["stop()", "exit()", "terminate()", "sleep()"], answer: "stop()" },
    { question: "Which method is called automatically when an object is created?", options: ["create()", "init()", "constructor", "new()"], answer: "constructor" },
    { question: "Which Java keyword is used to access superclass methods?", options: ["this", "super", "extends", "parent"], answer: "super" },
    { question: "Which of these statements is true about interfaces?", options: ["They can have constructors", "They can have static methods", "They can extend a class", "They cannot have any methods"], answer: "They can have static methods" }
];

// Shuffle questions every time page loads
questions = questions.sort(() => Math.random() - 0.5);

let currentIndex = 0;
let score = 0;
let incorrectAnswers = []; // store incorrect question info

function showQuestion() {
    let q = questions[currentIndex];
    document.getElementById("question").innerText = q.question;
    let optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    q.options.forEach(opt => {
        let btn = document.createElement("div");
        btn.classList.add("option");
        btn.innerText = opt;
        btn.onclick = () => selectAnswer(opt);
        optionsDiv.appendChild(btn);
    });
}

function selectAnswer(selected) {
    let currentQuestion = questions[currentIndex];

    if (selected === currentQuestion.answer) {
        score++;
    } else {
        incorrectAnswers.push({
            question: currentQuestion.question,
            selected: selected,
            correct: currentQuestion.answer
        });
    }

    currentIndex++;
    if (currentIndex < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("quiz-container").style.display = "none";
    document.getElementById("result-container").style.display = "block";

    let resultHTML = `<h2>🎯 Your Score: ${score} / ${questions.length}</h2>`;

    if (incorrectAnswers.length > 0) {
        resultHTML += "<h3>❌ Incorrect Questions:</h3><ul style='text-align:left; line-height:1.8'>";
        incorrectAnswers.forEach((item, index) => {
            resultHTML += `
                <li>
                    <strong>Q${index + 1}:</strong> ${item.question}<br>
                    <span style='color:red;'>Your Answer:</span> ${item.selected}<br>
                    <span style='color:green;'>Correct Answer:</span> ${item.correct}
                </li><br>
            `;
        });
        resultHTML += "</ul>";
    } else {
        resultHTML += "<p>🎉 Excellent! You answered all questions correctly!</p>";
    }

    document.getElementById("score").innerHTML = resultHTML;
}

function restartExam() {
    score = 0;
    currentIndex = 0;
    incorrectAnswers = [];
    document.getElementById("result-container").style.display = "none";
    document.getElementById("quiz-container").style.display = "block";
    showQuestion();
}

window.onload = showQuestion;

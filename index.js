// Defining the array of questions
const questions = [
    {
        question: "Who is the president of Nigeria",
        option: ["Bola Ahmed Tinubu", "Muhammadu Buhari", "Goodluck Jonathan", "Olusegun Obasanjo"],
        answer: "Bola Ahmed Tinubu"
    },
    {
        question: "What is the capital of Nigeria",
        option: ["Lagos", "Abuja", "Port Harcourt", "Kano"],
        answer: "Abuja"
    },
    {
        question: "What is the currency of Nigeria",
        option: ["Dollar", "Naira", "Pound Sterling", "Euro"],
        answer: "Naira"
    },
    {
        question: "What is the commercial city in Nigeria",
        option: ["Lagos", "Abuja", "Port Harcourt", "Kano"],
        answer: "Lagos"
    },
    {
        question: "What is Nigeria's main natural resource",
        option: ["Oil", "Coal", "Gold", "Diamond"],
        answer: "Oil"
    }
];

// Selecting the elements from the DOM
const quizSection = document.getElementById("quiz");
const scoreDisplay = document.getElementById("score");

// Function to display the quiz questions and options
function displayQuiz() {
    questions.forEach((q, index) => {
        // Container for each question
        const container = document.createElement("div");
        container.classList.add("question-block");

        // Question text
        const questionElement = document.createElement("p");
        questionElement.innerHTML = `${index + 1}. ${q.question}`;
        container.appendChild(questionElement);

        // Options
        q.option.forEach((option, i) => {
            const optionElement = document.createElement("input");
            optionElement.type = "radio";
            optionElement.name = `question-${index}`;
            optionElement.value = option; // store actual text value instead of A, B, C, D

            const labelElement = document.createElement("label");
            labelElement.innerHTML = `${String.fromCharCode(65 + i)}. ${option}`;

            container.appendChild(optionElement);
            container.appendChild(labelElement);
            container.appendChild(document.createElement("br"));
        });

        quizSection.appendChild(container);
    });

    // Add a Submit button at the end
    const submitBtn = document.createElement("button");
    submitBtn.textContent = "Submit Quiz";
    submitBtn.addEventListener("click", calculateScore);
    quizSection.appendChild(submitBtn);
}

// Function to calculate score and highlight answers
function calculateScore() {
    let score = 0;

    questions.forEach((q, index) => {
        const selected = document.querySelector(`input[name="question-${index}"]:checked`);
        const options = document.querySelectorAll(`input[name="question-${index}"]`);

        options.forEach((opt) => {
            const label = opt.nextSibling; // label right after the input

            // Reset previous styles
            label.classList.remove("correct", "wrong");

            if (opt.value === q.answer) {
                // Correct answer highlight
                label.classList.add("correct");
            }

            if (selected && opt === selected && opt.value !== q.answer) {
                // Wrong answer highlight
                label.classList.add("wrong");
            }
        });

        if (selected && selected.value === q.answer) {
            score++;
        }
    });

    scoreDisplay.textContent = `You scored ${score} out of ${questions.length}`;
}

// Call the function to display the quiz
displayQuiz();

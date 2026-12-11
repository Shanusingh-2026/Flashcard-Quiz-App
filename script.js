
let cards = JSON.parse(localStorage.getItem("flashcards")) || [
    {
        question: "What is HTML?",
        answer: "HTML stands for HyperText Markup Language."
    },
    {
        question: "What is CSS?",
        answer: "CSS stands for Cascading Style Sheets."
    },
    {
        question: "What is JavaScript?",
        answer: "JavaScript is a programming language."
    }
];

let currentIndex = 0;
let answerVisible = false;

function saveCards() {
    localStorage.setItem("flashcards", JSON.stringify(cards));
}

function displayCard() {
    const question = document.getElementById("cardText");
    const answer = document.getElementById("answerText");
    const title = document.getElementById("cardTitle");
    const counter = document.getElementById("counter");
    const showBtn = document.getElementById("showBtn");

    if (cards.length === 0) {
        title.innerText = "No Flashcards";
        question.innerText = "Add a new flashcard below.";
        answer.innerText = "";
        counter.innerText = "Card 0 of 0";
        answer.classList.add("hidden");
        showBtn.style.display = "none";
        return;
    }

    showBtn.style.display = "inline-block";

    question.innerText = cards[currentIndex].question;
    answer.innerText = cards[currentIndex].answer;

    counter.innerText =
        `Card ${currentIndex + 1} of ${cards.length}`;

    title.innerText = "Question";

    answer.classList.add("hidden");
    showBtn.innerText = "Show Answer";
    answerVisible = false;

    document.getElementById("questionInput").value =
        cards[currentIndex].question;

    document.getElementById("answerInput").value =
        cards[currentIndex].answer;
}

function showAnswer() {
    if (cards.length === 0) return;

    const answer = document.getElementById("answerText");
    const button = document.getElementById("showBtn");

    answerVisible = !answerVisible;

    answer.classList.toggle("hidden", !answerVisible);

    button.innerText = answerVisible
        ? "Hide Answer"
        : "Show Answer";
}

function nextCard() {
    if (cards.length === 0) return;

    currentIndex = (currentIndex + 1) % cards.length;
    displayCard();
}

function previousCard() {
    if (cards.length === 0) return;

    currentIndex =
        (currentIndex - 1 + cards.length) % cards.length;

    displayCard();
}

function addCard() {
    const question = document.getElementById("questionInput").value.trim();
    const answer = document.getElementById("answerInput").value.trim();

    if (!question || !answer) {
        showMessage("Please enter both question and answer!");
        return;
    }

    cards.push({ question, answer });
    currentIndex = cards.length - 1;

    saveCards();
    displayCard();
    showMessage("Flashcard added successfully!");
}

function editCard() {
    if (cards.length === 0) {
        showMessage("No card available to edit!");
        return;
    }

    const question = document.getElementById("questionInput").value.trim();
    const answer = document.getElementById("answerInput").value.trim();

    if (!question || !answer) {
        showMessage("Please enter both question and answer!");
        return;
    }

    cards[currentIndex] = { question, answer };

    saveCards();
    displayCard();
    showMessage("Flashcard updated successfully!");
}

function deleteCard() {
    if (cards.length === 0) {
        showMessage("No card available to delete!");
        return;
    }

    if (!confirm("Are you sure you want to delete this card?")) {
        return;
    }

    cards.splice(currentIndex, 1);

    if (currentIndex >= cards.length) {
        currentIndex = Math.max(0, cards.length - 1);
    }

    saveCards();
    displayCard();
    showMessage("Flashcard deleted successfully!");
}

function showMessage(message) {
    document.getElementById("message").innerText = message;
}

displayCard();

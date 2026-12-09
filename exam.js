
let timeLeft = 300;
let examSubmitted = false;

const timerDisplay = document.getElementById("timer");
const examForm = document.getElementById("examForm");

function updateTimer() {
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    timerDisplay.innerText =
        "Time Left: " +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");

    if (timeLeft <= 0) {
        clearInterval(timerInterval);
        examForm.requestSubmit();
        return;
    }

    timeLeft--;
}

let timerInterval = setInterval(updateTimer, 1000);

examForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (examSubmitted) return;
    examSubmitted = true;

    clearInterval(timerInterval);

    let score = 0;

    let answers = {
        q1: "B",
        q2: "A",
        q3: "C"
    };

    for (let question in answers) {
        let selected = document.querySelector(
            'input[name="' + question + '"]:checked'
        );

        if (selected && selected.value === answers[question]) {
            score++;
        }
    }

    sessionStorage.setItem("totalMarks", 3);
    sessionStorage.setItem("obtainedMarks", score);

    window.location.href = "result.html";
});

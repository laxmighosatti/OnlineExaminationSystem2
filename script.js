
// BACKEND CONNECTION
const API_URL = "http://localhost:8080";

// SHOW STUDENT LOGIN
function showLogin() {
    document.getElementById("student").scrollIntoView({
        behavior: "smooth"
    });
}

// STUDENT LOGIN
async function studentLogin() {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    const message = document.getElementById("loginMessage");

    if (username === "" || password === "") {
        message.innerText = "Please enter username and password!";
        return;
    }

    try {
        const response = await fetch(API_URL + "/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: new URLSearchParams({
                username: username,
                password: password
            })
        });

        const result = await response.text();
        message.innerText = result;

        if (response.ok && result.toLowerCase().includes("success")) {
            localStorage.setItem("loggedInStudent", username);
            startExamTimer();
        }

    } catch (error) {
        message.innerText = "Server connection failed!";
    }
}

// STUDENT REGISTRATION
async function registerStudent() {
    const name = document.getElementById("studentName").value.trim();
    const email = document.getElementById("email").value.trim();
    const username = document.getElementById("newUsername").value.trim();
    const password = document.getElementById("newPassword").value;

    const message = document.getElementById("registerMessage");

    if (!name || !email || !username || !password) {
        message.innerText = "Please fill all the fields!";
        return;
    }

    try {
        const response = await fetch(API_URL + "/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: new URLSearchParams({
                username: username,
                password: password
            })
        });

        const result = await response.text();
        message.innerText = result;

    } catch (error) {
        message.innerText = "Server connection failed!";
    }
}

// ADMIN LOGIN
async function adminLogin() {
    const username = document.getElementById("adminUsername").value.trim();
    const password = document.getElementById("adminPassword").value;

    const message = document.getElementById("adminMessage");

    if (!username || !password) {
        message.innerText = "Please enter admin details!";
        return;
    }

    try {
        const response = await fetch(API_URL + "/admin", {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: new URLSearchParams({
                username: username,
                password: password
            })
        });

        const result = await response.text();
        message.innerText = result;

    } catch (error) {
        message.innerText = "Server connection failed!";
    }
}

// EXAM TIMER
let examInterval;
let remainingTime = 2 * 60;

function startExamTimer() {
    clearInterval(examInterval);

    remainingTime = 2 * 60;
    updateTimer();

    examInterval = setInterval(function () {

        remainingTime--;

        updateTimer();

        if (remainingTime <= 0) {
            clearInterval(examInterval);

            document.getElementById("timerMessage").innerText =
                "Time is over! Please submit your examination.";

            alert("Your examination time is over!");

        }

    }, 1000);
}

function updateTimer() {
    const minutes = Math.floor(remainingTime / 60);
    const seconds = remainingTime % 60;

    document.getElementById("timer").innerText =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}

// SAVE EXAM RESULTS
function saveExamResult(username, marks, total) {
    let results = JSON.parse(localStorage.getItem("examResults")) || {};

    results[username] = {
        marks: marks,
        total: total
    };

    localStorage.setItem("examResults", JSON.stringify(results));
}

// VIEW RESULTS
function viewResults() {
    const username = document.getElementById("resultUsername").value.trim();
    const message = document.getElementById("resultMessage");

    if (username === "") {
        message.innerText = "Please enter your username!";
        return;
    }

    const results = JSON.parse(localStorage.getItem("examResults")) || {};

    if (results[username]) {
        message.innerText =
            "Your Marks: " + results[username].marks +
            " / " + results[username].total;
    } else {
        message.innerText = "No examination result found!";
    }
}

// CONTACT US
function sendMessage() {
    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    const response = document.getElementById("contactResponse");

    if (!name || !email || !message) {
        response.innerText = "Please fill all the fields!";
        return;
    }

    response.innerText =
        "Thank you, " + name + "! Your message has been recorded.";

    document.getElementById("contactName").value = "";
    document.getElementById("contactEmail").value = "";
    document.getElementById("contactMessage").value = "";
}


window.onload = function() {
    let total = sessionStorage.getItem("totalMarks");
    let obtained = sessionStorage.getItem("obtainedMarks");

    if (total !== null && obtained !== null) {
        let percentage = (obtained / total) * 100;
        let status = percentage >= 40 ? "PASS" : "FAIL";

        document.getElementById("result").innerHTML =
            "<h3>Result Details</h3>" +
            "<p>Total Marks: " + total + "</p>" +
            "<p>Obtained Marks: " + obtained + "</p>" +
            "<p>Percentage: " + percentage.toFixed(2) + "%</p>" +
            "<h3>Result: " + status + "</h3>";
    } else {
        document.getElementById("result").innerText =
            "No exam result available. Please attend the exam first.";
    }
};

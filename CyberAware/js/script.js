/* =========================================
   CYBERAWARE - JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // CYBERSECURITY QUIZ
    const quizForm = document.getElementById("cyber-quiz");
    const quizResult = document.getElementById("quiz-result");

    if (quizForm && quizResult) {

        const correctAnswers = {
            q1: "b",
            q2: "c",
            q3: "a",
            q4: "b",
            q5: "c"
        };

        quizForm.addEventListener("submit", function (event) {

            event.preventDefault();

            let score = 0;
            let totalQuestions = Object.keys(correctAnswers).length;
            let unanswered = [];

            // Check every answer
            for (let question in correctAnswers) {

                const selectedAnswer = quizForm.querySelector(
                    `input[name="${question}"]:checked`
                );

                if (!selectedAnswer) {
                    unanswered.push(question);
                } else if (
                    selectedAnswer.value === correctAnswers[question]
                ) {
                    score++;
                }
            }

            // Require all questions to be answered
            if (unanswered.length > 0) {

                quizResult.innerHTML = `
                    <h3>Almost there!</h3>
                    <p>Please answer all five questions before submitting.</p>
                `;

                quizResult.classList.add("show");
                return;
            }

            // Calculate percentage
            const percentage = Math.round(
                (score / totalQuestions) * 100
            );

            let message;

            if (score === 5) {
                message = "Excellent! You have strong cybersecurity awareness.";
            } else if (score >= 3) {
                message = "Good effort! Keep learning to strengthen your knowledge.";
            } else {
                message = "Keep practising! Explore our learning hub and try again.";
            }

            // Display results
            quizResult.innerHTML = `
                <h3>Your Quiz Results</h3>
                <p>You scored <strong>${score} out of ${totalQuestions}</strong>.</p>
                <p>Percentage: <strong>${percentage}%</strong></p>
                <p>${message}</p>
            `;

            quizResult.classList.add("show");

            // Bring results into view
            quizResult.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        });

        // Reset quiz results when trying again
        quizForm.addEventListener("reset", function () {

            quizResult.classList.remove("show");
            quizResult.innerHTML = "";

        });
    }

    // FOOTER YEAR
    const footerYears = document.querySelectorAll(".footer p:first-child");

    footerYears.forEach(function (footer) {
        footer.textContent =
            `© ${new Date().getFullYear()} CyberAware. All rights reserved.`;
    });

});
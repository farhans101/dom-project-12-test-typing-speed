
document.addEventListener("DOMContentLoaded", () => {

    const quotes = [
        "Practice every day to improve your typing speed and accuracy",
        "Learning to code requires patience focus and consistent effort",
        "Typing fast is a skill that grows with regular daily practice",
        "Small progress every day leads to big results over time",
        "Focus on accuracy first speed will come naturally later",
        "Success comes from discipline not motivation alone",
        "A calm mind helps you type better and make fewer mistakes",
        "Mistakes are part of learning so keep practicing without fear",
        "Consistency is more important than typing very fast once",
        "Good posture improves comfort and typing performance",
        "Every expert typist started slow and improved with practice",
        "Clear goals make learning typing more enjoyable and effective",
        "Typing tests help measure progress and build confidence",
        "Stay relaxed while typing to avoid unnecessary errors",
        "Improvement happens when you practice with full attention",
        "Speed increases naturally when your fingers learn the keys",
        "Typing accurately builds confidence and reduces frustration",
        "Daily practice helps develop strong muscle memory",
        "Learning skills takes time so be patient with yourself"

    ];

    const quoteDisplay = document.getElementById("quote");
    const inputBox = document.getElementById("inputBox");
    const startButton = document.getElementById("startButton");
    const resultDisplay = document.getElementById("resultDiv");


    let currentQuote;
    let startTime;


    startButton.addEventListener("click", startTest);
    inputBox.addEventListener('input', checkInput);

    function startTest() {
        const randomIndex = Math.floor(Math.random() * quotes.length);
        currentQuote = quotes[randomIndex];
        quoteDisplay.innerText = currentQuote;

        inputBox.value = "";

        inputBox.removeAttribute("disabled");
        inputBox.focus();

        resultDisplay.innerText = "";

        startTime = new Date().getTime();

    }

    function checkInput() {
        const typedText = inputBox.value;

        if (typedText === currentQuote) {
            const endTime = new Date().getTime();
            const timeTaken = (endTime - startTime) / 1000;
            const wordPerMin = typedText.split(" ").length / timeTaken * 60;

            inputBox.setAttribute("disabled", true);

            resultDisplay.innerText = `You typed at: ${wordPerMin.toFixed(0)} (WPM) Words Per Minute`;
        }
    }
});
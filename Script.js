let currentExpression = "";
const processDisplay = document.getElementById('process');
const answerDisplay = document.getElementById('answer');

// Updates the large text on the screen
function updateDisplay() {
    answerDisplay.innerText = currentExpression || "0";
}

// Adds numbers and operators to the screen
function appendValue(value) {
    currentExpression += value;
    updateDisplay();
}

// The 'AC' Button logic
function clearDisplay() {
    currentExpression = "";
    processDisplay.innerText = "";
    updateDisplay();
}

// The 'DEL' Button logic
function deleteLast() {
    currentExpression = currentExpression.slice(0, -1);
    updateDisplay();
}

// The '=' Button logic (Basic Math)
function calculateResult() {
    if (!currentExpression) return;
    
    try {
        // Move the expression to the top screen
        processDisplay.innerText = currentExpression + " =";
        
        // Use Math.js to evaluate safely
        const result = math.evaluate(currentExpression);
        
        // Show result on the bottom screen
        currentExpression = result.toString();
        updateDisplay();
    } catch (error) {
        answerDisplay.innerText = "Error";
        currentExpression = "";
    }
}

// The Calculus Module logic (Derivative: d/dx)
function calculateDerivative() {
    if (!currentExpression) return;

    try {
        // Show the process: d/dx (expression) =
        processDisplay.innerText = `d/dx ( ${currentExpression} ) =`;
        
        // Tell Math.js to find the derivative with respect to 'x'
        const result = math.derivative(currentExpression, 'x');
        
        // Display the symbolic derivative
        currentExpression = result.toString();
        updateDisplay();
    } catch (error) {
        answerDisplay.innerText = "Math Error";
        currentExpression = "";
    }
}

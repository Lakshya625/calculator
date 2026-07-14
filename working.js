let one = 1 ;
let two = 2 ;
let three = 3 ;
let four = 4 ;
let five = 5 ;
let six = 6 ;
let seven = 7 ;
let eight = 8 ;
let nine = 9 ;
let zero = 0 ;
let point = "." ;
let add = "+" ;
let sub = "-" ;
let div = "/";
let mul = "*";
let sqrt = "√" ;
let power = "^"
let CE = "" ; 
let back = function() { currentInput = currentInput.slice(0, -1); }
let equal = function() { if (operator) { const result = eval(previousValue + operator + currentInput); currentInput = result.toString(); operator = null; previousValue = 0; } }
let addsub = function() { if (currentInput) currentInput = (parseFloat(currentInput) * -1).toString(); }
let inverse = function() { if (currentInput) currentInput = (1 / parseFloat(currentInput)).toString(); }
let remainder = "%";
let currentInput = "";
let previousValue = 0;
let operator = null;

// Update display on screen
function updateDisplay() {
    document.getElementById("area").innerText = currentInput || "0";
}

// Input number
function inputNumber(num) {
    if (num === "." && currentInput.includes(".")) return;
    currentInput += num;
    updateDisplay();
}

// Handle operators
function handleOperator(op) {
    if (currentInput === "") return;
    // Append operator to equation
    currentInput += " " + op + " ";
    updateDisplay();
}

// Square root function
function squareRoot() {
    if (currentInput) {
        try {
            // Extract the last number and apply sqrt
            let equation = currentInput.replace(/\s/g, "");
            let result = Math.sqrt(eval(equation)).toString();
            currentInput = result;
            updateDisplay();
        } catch (e) {
            currentInput = "Error";
            updateDisplay();
        }
    }
}

// Power/Square function
function powerFunction() {
    if (currentInput) {
        try {
            let equation = currentInput.replace(/\s/g, "");
            let result = (eval(equation) ** 2).toString();
            currentInput = result;
            updateDisplay();
        } catch (e) {
            currentInput = "Error";
            updateDisplay();
        }
    }
}

// Clear Entry
function clearEntry() {
    currentInput = "";
    updateDisplay();
}

// Clear All
function clearAll() {
    currentInput = "";
    previousValue = 0;
    operator = null;
    updateDisplay();
}

// Delete last digit
function deleteLast() {
    currentInput = currentInput.slice(0, -1);
    updateDisplay();
}

// Toggle plus/minus
function toggleSign() {
    if (currentInput) {
        try {
            let equation = currentInput.replace(/\s/g, "");
            let result = (eval(equation) * -1).toString();
            currentInput = result;
            updateDisplay();
        } catch (e) {
            currentInput = "Error";
            updateDisplay();
        }
    }
}

// Inverse (1/x)
function inverseValue() {
    if (currentInput) {
        try {
            let equation = currentInput.replace(/\s/g, "");
            let result = (1 / eval(equation)).toString();
            currentInput = result;
            updateDisplay();
        } catch (e) {
            currentInput = "Error";
            updateDisplay();
        }
    }
}

// Remainder function
function remainderFunc() {
    if (currentInput === "") return;
    currentInput += " % ";
    updateDisplay();
}

// Calculate result - evaluates entire equation when equal is pressed
function calculate() {
    if (currentInput === "") return;
    
    try {
        // Remove spaces and evaluate the entire equation
        let equation = currentInput.replace(/\s/g, "");
        let result = eval(equation);
        currentInput = result.toString();
        operator = null;
        previousValue = 0;
        updateDisplay();
    } catch (e) {
        currentInput = "Error";
        updateDisplay();
    }
}

// Event Listeners for Number Buttons
document.getElementById("one").addEventListener("click", () => inputNumber("1"));
document.getElementById("two").addEventListener("click", () => inputNumber("2"));
document.getElementById("three").addEventListener("click", () => inputNumber("3"));
document.getElementById("four").addEventListener("click", () => inputNumber("4"));
document.getElementById("five").addEventListener("click", () => inputNumber("5"));
document.getElementById("six").addEventListener("click", () => inputNumber("6"));
document.getElementById("seven").addEventListener("click", () => inputNumber("7"));
document.getElementById("eight").addEventListener("click", () => inputNumber("8"));
document.getElementById("nine").addEventListener("click", () => inputNumber("9"));
document.getElementById("zero").addEventListener("click", () => inputNumber("0"));
document.getElementById("point").addEventListener("click", () => inputNumber("."));

// Event Listeners for Operators
document.getElementById("add").addEventListener("click", () => handleOperator("+"));
document.getElementById("sub").addEventListener("click", () => handleOperator("-"));
document.getElementById("mul").addEventListener("click", () => handleOperator("*"));
document.getElementById("div").addEventListener("click", () => handleOperator("/"));

// Event Listeners for Special Functions
document.getElementById("equal").addEventListener("click", calculate);
document.getElementById("clear-all").addEventListener("click", clearAll);
document.getElementById("clear-last").addEventListener("click", deleteLast);
document.getElementById("square-root").addEventListener("click", squareRoot);
document.getElementById("square").addEventListener("click", powerFunction);
document.getElementById("plus-minus").addEventListener("click", toggleSign);
document.getElementById("inverse").addEventListener("click", inverseValue);
document.getElementById("remainder").addEventListener("click", remainderFunc);

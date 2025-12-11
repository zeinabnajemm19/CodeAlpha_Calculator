const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

let currentInput = '';
let operator = '';
let firstNumber = null;
let shouldResetScreen = false;

buttons.forEach(button => {
    button.addEventListener('click', () => handleButtonClick(button));
});


document.addEventListener('keydown', e => {
    if ((e.key >= '0' && e.key <= '9') || e.key === '.') appendNumber(e.key);
    else if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') setOperator(e.key);
    else if (e.key === 'Enter') calculate();
    else if (e.key === 'Backspace') clearScreen();
});

function handleButtonClick(button) {
    if (button.classList.contains('number')) appendNumber(button.textContent);
    else if (button.classList.contains('dot')) appendDot();
    else if (button.classList.contains('operator')) setOperator(button.textContent);
    else if (button.classList.contains('equal')) calculate();
    else if (button.classList.contains('clear')) clearScreen();
}

function appendNumber(number) {
    if (shouldResetScreen) {
        display.textContent = '';
        shouldResetScreen = false;
    }
    if (display.textContent === '0') display.textContent = number;
    else display.textContent += number;
}

function appendDot() {
    if (!display.textContent.includes('.')) display.textContent += '.';
}

function setOperator(op) {
    if (firstNumber === null) {
        firstNumber = parseFloat(display.textContent);
    } else if (!shouldResetScreen) {
        calculate();
    }
    operator = op;
    shouldResetScreen = true;
}

function calculate() {
    if (operator === '' || firstNumber === null) return;
    let secondNumber = parseFloat(display.textContent);
    let result = 0;
    switch (operator) {
        case '+': result = firstNumber + secondNumber; break;
        case '−': result = firstNumber - secondNumber; break;
        case '×': result = firstNumber * secondNumber; break;
        case '÷': result = firstNumber / secondNumber; break;
        case '+': result = firstNumber + secondNumber; break;
    }
    display.textContent = result;
    firstNumber = result;
    operator = '';
    shouldResetScreen = true;
}

function clearScreen() {
    display.textContent = '0';
    firstNumber = null;
    operator = '';
    shouldResetScreen = false;
}

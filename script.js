function add(a, b) {
  return Number(a) + Number(b);
}

function subtract(a, b) {
  return Number(a) - Number(b);
}

function multiply(a, b) {
  return Number(a) * Number(b);
}

function divide(a, b) {
  return Number(a) / Number(b);
}

function operate(a, b, op) {
  switch (op) {
    case "+":
      return add(a, b);
    case "-":
      return subtract(a, b);
    case "*":
      return multiply(a, b);
    case "/":
      return divide(a, b);
    default:
      console.error("The operator is not defined");
  }
}

let currentInput = "";
let previousValue = "";
let operator = null;

const btns = document.querySelectorAll("button");
const display = document.querySelector(".display-text");

btns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const value = btn.textContent;

    // Clear
    if (value === "CLEAR") {
      currentInput = "";
      previousValue = "";
      operator = null;

      display.textContent = "";

      return;
    }

    // Delete
    if (value === "DELETE") {
      currentInput = currentInput.slice(0, -1);
      display.textContent = currentInput || "";
      return;
    }

    // If it's an operator
    if (["+", "-", "*", "/"].includes(value)) {
      // prevent double operator press
      if (currentInput === "") return;

      if (previousValue !== "") {
        // perform pending calculation
        previousValue = operate(
          previousValue,
          currentInput,
          operator
        ).toString();
      } else {
        previousValue = currentInput;
      }

      operator = value;
      currentInput = "";
      display.textContent = previousValue + " " + operator;

      return;
    }

    // If equals is pressed
    if (value === "=") {
      if (previousValue === "" || currentInput === "" || !operator) return;

      const result = operate(previousValue, currentInput, operator);
      display.textContent = result;

      currentInput = result.toString();
      previousValue = "";
      operator = null;

      return;
    }

    // If it's a number or dot
    if (/[0-9.]/.test(value)) {
      // prevent multiple dots
      if (value === "." && currentInput.includes(".")) return;

      currentInput += value;
      display.textContent = currentInput;
    }
  });
});

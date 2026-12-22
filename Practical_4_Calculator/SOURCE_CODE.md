# Source Code – Practical 4 Calculator

This file contains the complete source code used in this practical. The original runnable files are also kept separately in this folder.


## `index.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Simple Interactive Calculator</title>
  <style>
    body { font-family: Arial, sans-serif; background: #eef3f9; padding: 24px; }
    .calculator { max-width: 420px; margin: 40px auto; background: white; padding: 25px; border-radius: 12px; box-shadow: 0 4px 18px #0002; }
    h1 { color: #173b68; }
    input { width: 100%; box-sizing: border-box; padding: 12px; margin: 8px 0 14px; border: 1px solid #aaa; border-radius: 6px; }
    .buttons { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
    button { padding: 12px; border: 0; border-radius: 6px; color: white; background: #173b68; cursor: pointer; }
    button:hover { background: #b16b2d; }
    #result { font-size: 18px; font-weight: bold; margin-top: 20px; overflow-wrap: anywhere; }
  </style>
</head>
<body>
  <main class="calculator">
    <h1>Simple Calculator</h1>
    <label for="num1">First Number</label>
    <input id="num1" type="number" step="any" placeholder="Enter first number">
    <label for="num2">Second Number</label>
    <input id="num2" type="number" step="any" placeholder="Enter second number">
    <div class="buttons">
      <button id="add">Addition (+)</button>
      <button id="subtract">Subtraction (−)</button>
      <button id="multiply">Multiplication (×)</button>
      <button id="divide">Division (÷)</button>
    </div>
    <p id="result" aria-live="polite">Result will appear here.</p>
  </main>
  <script src="script.js"></script>
</body>
</html>
```


## `script.js`

```javascript
const firstInput = document.getElementById("num1");
const secondInput = document.getElementById("num2");
const result = document.getElementById("result");

function getNumbers() {
  if (firstInput.value === "" || secondInput.value === "") {
    result.textContent = "Please enter both numbers.";
    return null;
  }
  return [Number(firstInput.value), Number(secondInput.value)];
}

function addition() {
  const numbers = getNumbers();
  if (numbers) result.textContent = "Result: " + (numbers[0] + numbers[1]);
}
function subtraction() {
  const numbers = getNumbers();
  if (numbers) result.textContent = "Result: " + (numbers[0] - numbers[1]);
}
function multiplication() {
  const numbers = getNumbers();
  if (numbers) result.textContent = "Result: " + (numbers[0] * numbers[1]);
}
function division() {
  const numbers = getNumbers();
  if (!numbers) return;
  if (numbers[1] === 0) {
    result.textContent = "Cannot divide by zero.";
    return;
  }
  result.textContent = "Result: " + (numbers[0] / numbers[1]);
}

document.getElementById("add").addEventListener("click", addition);
document.getElementById("subtract").addEventListener("click", subtraction);
document.getElementById("multiply").addEventListener("click", multiplication);
document.getElementById("divide").addEventListener("click", division);
```

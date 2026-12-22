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

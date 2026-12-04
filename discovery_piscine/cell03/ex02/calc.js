const form = document.getElementById("calc-form");
const leftInput = document.getElementById("left-num");
const rightInput = document.getElementById("right-num");
const operatorSelect = document.getElementById("operator");

function parseNonNegativeInt(rawValue) {
  const trimmed = rawValue.trim();
  if (!/^\d+$/.test(trimmed)) {
    return null;
  }
  const num = Number(trimmed);
  if (!Number.isSafeInteger(num) || num < 0) {
    return null;
  }
  return num;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const left = parseNonNegativeInt(leftInput.value);
  const right = parseNonNegativeInt(rightInput.value);
  const op = operatorSelect.value;

  if (left === null || right === null) {
    alert("Error :(");
    return;
  }

  if ((op === "/" || op === "%") && right === 0) {
    alert("It's over 9000!");
    return;
  }

  let result;
  switch (op) {
    case "+":
      result = left + right;
      break;
    case "-":
      result = left - right;
      break;
    case "*":
      result = left * right;
      break;
    case "/":
      result = left / right;
      break;
    case "%":
      result = left % right;
      break;
    default:
      alert("Error :(");
      return;
  }

  alert(result);
  console.log(result);
});

setInterval(() => {
  alert("Please, use me...");
}, 30000);

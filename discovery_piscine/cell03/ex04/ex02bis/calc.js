$(function () {
  function parseNonNegativeInt(rawValue) {
    const trimmed = String(rawValue).trim();
    if (!/^\d+$/.test(trimmed)) {
      return null;
    }
    const num = Number(trimmed);
    if (!Number.isSafeInteger(num) || num < 0) {
      return null;
    }
    return num;
  }

  $("#calc-form").on("submit", function (event) {
    event.preventDefault();

    const left = parseNonNegativeInt($("#left-num").val());
    const right = parseNonNegativeInt($("#right-num").val());
    const op = $("#operator").val();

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

  setInterval(function () {
    alert("Please, use me...");
  }, 30000);
});

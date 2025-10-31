const exp = document.getElementById("exp");
const result = document.getElementById("result");

exp.addEventListener("input", () => {
  let value = exp.value.trim();

  if (value === "") {
    result.value = "";
    return;
  }

  try {
    if (/^[0-9+\-*/().\s]+$/.test(value)) {
      let calculated = eval(value);
      result.value = calculated;
    } else {
      result.value = "Ошибка: неверное выражение";
    }
  } catch (error) {
    result.value = "Ошибка вычисления";
  }
});

/**
 * Шифр Цезаря 
 * @param {string} str - Исходная строка
 * @param {number} shift - Величина сдвига
 * @param {string} action - 'encode' или 'decode'
 * @returns {string} Результат шифрования/дешифрования
 */
function cesar(str, shift, action) {
  const alphabetLower = "абвгдеёжзийклмнопрстуфхцчшщъыьэюя";
  const alphabetUpper = "АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ";
  const n = 33;

  // Для дешифровки сдвигаем в обратную сторону
  const realShift = action === "decode" ? -shift : shift;

  let result = "";

  for (let i = 0; i < str.length; i++) {
    const char = str[i];
    let alphabet = null;
    let idx = -1;

    if (alphabetLower.includes(char)) {
      alphabet = alphabetLower;
      idx = alphabetLower.indexOf(char);
    } else if (alphabetUpper.includes(char)) {
      alphabet = alphabetUpper;
      idx = alphabetUpper.indexOf(char);
    }

    if (idx === -1) {
      // Символ не из алфавита — оставляем без изменений
      result += char;
    } else {
      let newIdx = (idx + realShift) % n;
      if (newIdx < 0) newIdx += n; // для отрицательного сдвига
      result += alphabet[newIdx];
    }
  }

  return result;
}

// console.log(cesar("эзтыхз фзъзъз", 8, "decode")); // хакуна матата

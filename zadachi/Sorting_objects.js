
//  Сортирует массив объектов по возрастанию значения указанного ключа.
//  Не использует встроенные функции сортировки.
 @param {Array<Object>} 
 @param {string} 
 @returns {Array<Object>} 

function getSortedArray(array, key) {
  // Создаём копию массива, чтобы не мутировать исходный
  const result = array.slice();

  // Пузырьковая сортировка
  const n = result.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - 1 - i; j++) {
      const a = result[j][key];
      const b = result[j + 1][key];

      // Сравнение: работает и для чисел, и для строк
      if (a > b) {
        // Меняем местами
        const temp = result[j];
        result[j] = result[j + 1];
        result[j + 1] = temp;
      }
    }
  }

  return result;
}

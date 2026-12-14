/**
 * Возвращает x в степени n.
 * Поддерживает только натуральные значения n (целые числа >= 0).
 * Не использует встроенную операцию возведения в степень.
 */
function pow(x, n) {
  let result = 1;
  for (let i = 0; i < n; i++) {
    result *= x;
  }
  return result;
}


// console.log(pow(2, 3)); // 8
// console.log(pow(5, 0)); // 1
// console.log(pow(3, 4)); // 81

 @param {number} 
 @returns {bigint} 
 
function fibb(n) {
  if (n === 0) return 0n;
  if (n === 1) return 1n;

  let a = 0n;
  let b = 1n;

  for (let i = 2; i <= n; i++) {
    const c = a + b;
    a = b;
    b = c;
  }

  return b;
}

// console.log(fibb(0));   // 0n
// console.log(fibb(1));   // 1n
// console.log(fibb(10));  // 55n
// console.log(fibb(100)); // 354224848179261915075n

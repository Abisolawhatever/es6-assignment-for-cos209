// spreadOperators.js
const arrA = [1, 2, 3];
const arrB = [4, 5, 6];
const merged = [...arrA, ...arrB];
const obj1 = { a: 1, b: 2 };
const obj2 = { ...obj1, c: 3 };
function sumAll(...nums) { return nums.reduce((s, n) => s + n, 0); }
export { merged, obj2, sumAll };
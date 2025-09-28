// arrowFunctions.js
const numbers = [1, 2, 3, 4, 5];
const double = n => n * 2;
const sumAndDouble = (arr) => { const sum = arr.reduce((acc, x) => acc + x, 0); return arr.map(double).concat(['sum', sum]); };
const counter = { count: 0, increaseLater() { setTimeout(() => { this.count += 1; console.log('count after increaseLater:', this.count); }, 0); } };
export { numbers, double, sumAndDouble, counter };
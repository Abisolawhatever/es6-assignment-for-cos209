// destructuring.js
const user = { id: 1, username: 'abisola', profile: { firstName: 'Adejumo', lastName: 'Kikelomo', } };
const { username, profile: { firstName: fName, lastName: lName }, role = 'student' } = user;
const rgb = [255, 200, 100];
const [r, g, b, a = 1] = rgb;
const nested = { a: { b: { c: 42 } } };
const { a: { b: { c } } } = nested;
export { username, fName, lName, role, r, g, b, a, c };
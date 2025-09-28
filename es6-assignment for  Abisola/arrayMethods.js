// arrayMethods.js
const people = [
  { name: 'Ada', age: 22 },
  { name: 'Bayo', age: 30 },
  { name: 'Chi', age: 17 },
];
const names = people.map(p => p.name);
const adults = people.filter(p => p.age >= 18);
const averageAge = people.reduce((acc, p, _, arr) => acc + p.age / arr.length, 0);
const logNames = () => people.forEach(p => console.log('person:', p.name));
const findMinor = people.find(p => p.age < 18);
const hasMinor = people.some(p => p.age < 18);
const allAdults = people.every(p => p.age >= 18);
export { people, names, adults, averageAge, logNames, findMinor, hasMinor, allAdults };
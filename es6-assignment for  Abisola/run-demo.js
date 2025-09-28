// run-demo.js
import { Person, Student } from './classes.js';
import { numbers, double, sumAndDouble, counter } from './arrowFunctions.js';
import { PI, variableDemo } from './variables.js';
import { names, adults, averageAge, logNames, findMinor, hasMinor, allAdults } from './arrayMethods.js';
import * as Des from './destructuring.js';
import { ageMessage, gradeLetter } from './ternaryOperators.js';
import { merged, obj2, sumAll } from './spreadOperators.js';
import { demo as moduleDemo } from './modules/main.js';

console.log('--- CLASSES ---');
const s = new Student('Adejumo', 'Kikelomo', '24/0001');
console.log(s.fullName());
console.log('Initials:', s.initials);
console.log('Static greet:', Person.greet(s));

console.log('\n--- ARROW FUNCTIONS ---');
console.log('numbers doubled:', numbers.map(double));
console.log('sumAndDouble:', sumAndDouble(numbers));
counter.increaseLater();

console.log('\n--- VARIABLES ---');
console.log('PI constant:', PI);
variableDemo();

console.log('\n--- ARRAY METHODS ---');
console.log('names:', names);
console.log('adults:', adults);
console.log('avg age:', averageAge);
console.log('findMinor:', findMinor);
console.log('hasMinor:', hasMinor, 'allAdults:', allAdults);
logNames();

console.log('\n--- DESTRUCTURING ---');
console.log('username, firstName, lastName, role:', Des.username, Des.fName, Des.lName, Des.role);

console.log('\n--- TERNARY ---');
console.log('ageMessage(20):', ageMessage(20));
console.log('gradeLetter(85):', gradeLetter(85));

console.log('\n--- SPREAD OPERATORS ---');
console.log('merged arrays:', merged);
console.log('copied object obj2:', obj2);
console.log('sumAll(1,2,3,4):', sumAll(1,2,3,4));

console.log('\n--- MODULES ---');
moduleDemo();

console.log('\nDemo finished (check console output).');
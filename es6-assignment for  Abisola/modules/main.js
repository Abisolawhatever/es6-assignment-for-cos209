// modules/main.js
import greet, { add, APP_NAME } from './utils.js';
function demo() {
  console.log(greet('Abisola'));
  console.log('2 + 3 =', add(2, 3));
  console.log('App:', APP_NAME);
}
export { demo };
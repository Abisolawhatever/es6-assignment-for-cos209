// variables.js
const PI = 3.14159;
function variableDemo() {
  let x = 10;
  { let x = 20; console.log('inner x:', x); }
  console.log('outer x:', x);
  const config = { debug: true };
  config.debug = false;
  console.log('config.debug (after mutation):', config.debug);
}
export { PI, variableDemo };
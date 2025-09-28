// modules/utils.js
export function add(a, b) { return a + b; }
export const APP_NAME = 'ES6 Demo';
export default function greeting(name = 'friend') { return `Hello, ${name}! Welcome to ${APP_NAME}`; }
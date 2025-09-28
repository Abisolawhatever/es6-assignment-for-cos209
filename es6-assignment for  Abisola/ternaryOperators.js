// ternaryOperators.js
function ageMessage(age) { return age >= 18 ? 'Adult' : 'Minor'; }
function gradeLetter(score) {
  return score >= 90 ? 'A' : score >= 80 ? 'B' : score >= 70 ? 'C' : score >= 60 ? 'D' : 'F';
}
export { ageMessage, gradeLetter };
// classes.js
class Person {
  constructor(firstName, lastName) {
    this.firstName = firstName;
    this.lastName = lastName;
  }
  fullName() { return `${this.firstName} ${this.lastName}`; }
  get initials() { return `${this.firstName[0].toUpperCase()}.${this.lastName[0].toUpperCase()}.`; }
  static greet(person) { return `Hello, ${person.fullName()}!`; }
}
class Student extends Person {
  constructor(firstName, lastName, id) { super(firstName, lastName); this.id = id; }
  fullName() { return `${super.fullName()} (ID: ${this.id})`; }
}
export { Person, Student };
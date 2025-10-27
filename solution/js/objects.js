const person = {
  firstName: "John",
  lastName: "Doe",
  dateOfBirth: new Date(1995, 8, 20),
  fullName: function () {
    return `${this.firstName} ${this.lastName}`;
    // September 20, 1995 (month starts at 0)
  },
  age: function () {
    const today = new Date();
    let age = today.getFullYear() - this.dateOfBirth.getFullYear();
    let deltaM = today.getMonth() - this.dateOfBirth.getMonth();
    if (
      deltaM < 0 ||
      (deltaM === 0 && today.getDate() < this.dateOfBirth.getDate())
    ) {
      age--;
    }
    return age;
  },
};

console.clear();
console.log(person.fullName());
console.log(person.age());
person.lastName = "Smith";
console.log(person.fullName());

showObjectOnTable("data-table-1", person);

const randomPersonFactory = function () {
  const person = {
    firstName:
      englishFirstNames[Math.floor(Math.random() * englishFirstNames.length)],
    lastName:
      englishLastNames[Math.floor(Math.random() * englishLastNames.length)],
    fullName: function () {
      return `${this.firstName} ${this.lastName}`;
    },
    age: function () {
      const today = new Date();
      let age = today.getFullYear() - this.dateOfBirth.getFullYear();
      let deltaM = today.getMonth() - this.dateOfBirth.getMonth();
      if (
        deltaM < 0 ||
        (deltaM === 0 && today.getDate() < this.dateOfBirth.getDate())
      ) {
        age--;
      }
      return age;
    },
  };

  return person;
};

console.clear();
const personA = randomPersonFactory();
const personB = randomPersonFactory();

personB.contacts = {
  email: `${personB.firstName.toLowerCase()}.${personB.lastName.toLowerCase()}@example.com`,
  phone: "923843343",
};
console.log(JSON.stringify(personB));

const personC = { ...personB };

personB.contacts.phone = "ZASDASDSA";

//const personC = Object.create(personA);

console.log(personA);
console.log(personB);
console.log(personC);

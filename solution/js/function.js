//"use strict";

const obj = {
  name: "Alice",
  age: 30,
  greet: function () {
    console.log(this);
    return `Hello, my name is ${this.name} and I am ${this.age} years old.`;
  },
  farewell() {
    console.log(this);
    return `Goodbye from ${this.name}!`;
  },
  greetAgain: () => {
    console.log(this);
    return `Hello again from ${this.name}, I'm ${this.age} years old!`;
  },
};
console.clear();
console.log(obj.greet());
console.log(obj.farewell());
console.log(obj.greetAgain());

// const x = obj.greet;

// console.log(x());

console.clear();

const _self = this;

function globalTest1(_self) {
  console.log(_self);
}
const globalTest2 = () => {
  console.log(this);
};
const globalTest3 = () => {
  console.log(this);
};
console.clear();
globalTest1(_self);
globalTest2();
globalTest3();

console.clear();

const sqr1 = function (x) {
  return x ** 2;
};
const sqr2 = (x) => x ** 2;
const sqr3 = function (x) {
  return x ** 2;
};
const sqr4 = ((x) => x ** 2)(4);

console.clear();
console.log(typeof sqr1, " | ", sqr1);
console.log(typeof sqr2, " | ", sqr2);
console.log(typeof sqr3, " | ", sqr3);
console.log(typeof sqr4, " | ", sqr4);

// IIFE

const lib = (() => {
  const config = {};
  const featureX = () => {};

  return {
    featureX,
  };
})();

lib.featureX();

const student3 = {
  id: "20250323",
  name: "John Smith",
  course: "Computer Science",
  grades: [
    {
      discipline: "Mathematics",
      grade: 10,
    },
    {
      discipline: "Analysis",
      grade: null,
    },
    {
      discipline: "Physics",
      grade: 8,
    },
    {
      discipline: "English",
      grade: 14,
    },
    {
      discipline: "Programming 1",
      grade: 18,
    },
  ],
  averageGrade(weightCallback) {
    const initialValue = {
      weightedSum: 0,
      totalWeight: 0,
    };
    const total = this.grades.reduce((acc, item) => {
      if (!weightCallback) {
        // no weightCallback provided:
        if (item.grade === null || item.grade === undefined) {
          return acc;
        }
        acc.weightedSum += item.grade;
        acc.totalWeight++;
        return acc;
      } else {
        // weightCallback provided:
        const weight = weightCallback(item, this.course);
        if (weight === null || weight === undefined || weight <= 0) {
          return acc;
        }
        acc.weightedSum += item.grade * weight;
        acc.totalWeight += weight;
        return acc;
      }
    }, initialValue);
    return total.weightedSum / total.totalWeight;
  },
};
console.clear();
console.log("Average Grade: " + student3.averageGrade());

console.clear();
// No Weight Callback: Default calculation
const average1 = student3.averageGrade();
console.log("Average Grade 1: " + average1);

const average2 = student3.averageGrade((disc) => (disc.grade >= 10 ? 1 : null));
console.log("Average Grade 2: " + average2);

const average3 = student3.averageGrade((disc, course) => {
  if (disc.grade < 10) return null;
  if (disc.discipline === "Mathematics") return 2;
  if (course === "Computer Science" && disc.discipline === "Programming 1")
    return 3;
  return 1;
});
console.log("Average Grade 3: " + average3);

student3.course = "Civil Engineering";
const average4 = student3.averageGrade((disc, course) => {
  if (disc.grade < 10) return null;
  if (disc.discipline === "Mathematics") return 2;
  if (course === "Computer Science" && disc.discipline === "Programming 1")
    return 3;
  return 1;
});
console.log("Average Grade 4: " + average4);

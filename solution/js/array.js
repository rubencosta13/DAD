const buildArrayOfIntegers = (total, random = false, min = 1, max = 100) => {
  // if random is false, it will return an array of integers from (min) to (total + min - 1)
  // e.g., buildArrayOfIntegers(5) => [1, 2, 3, 4, 5]
  // e.g., buildArrayOfIntegers(5, false, 3) => [3, 4, 5, 6, 7]
  // if random is true, it will return an array of random integers
  // between min and max (inclusive) -
  // e.g., buildArrayOfIntegers(5, true, 1, 10) => [3, 7, 1, 9, 4]

  const array = [];

  if (!random) {
    for (let i = 0; i < total; i++) {
      array.push(i + min);
    }
    return array;
    // return Array.from({ length: total }, (_, i) => i + min);
  }

  //   const uniqueSet = new Set();
  //   do {
  //     uniqueSet.add(Math.floor(Math.random() * (max - min) + min));
  //   } while (uniqueSet.size != total);
  //   return Array.from(uniqueSet);

  for (let i = 0; i < total; i++) {
    array.push(Math.floor(Math.random() * (max - min) + min));
  }

  return array;
  //   return Array.from({ length: total }, (_, i) =>
  //     Math.floor(Math.random() * (max - min) + min)
  //   );
};

const randomArray = buildArrayOfIntegers(100, true, 0, 20);

showArrayOnTable("data-table-1", randomArray);

randomArray.push("Z");
randomArray.unshift("A");

randomArray.splice(2, 1);

console.log(randomArray.pop());
console.log(randomArray.shift());
console.log(randomArray.length);

console.log(randomArray.toString());
console.log(randomArray.join(", "));
console.log(randomArray.join(" - "));

console.log(randomArray.indexOf("19"));

console.log(randomArray.slice(5, 10));

console.clear();

showArrayOnTable("data-table-2", []);
let arrStudents = createArrayOfStudents(100);

const passingStudents = arrStudents.filter((e) => e.grade >= 10);
const failingStudent = arrStudents.filter((e) => e.grade < 10);

showArrayOnTable("data-table-1", passingStudents);
showArrayOnTable("data-table-2", failingStudent);

const sum = (a, b) => a + b;

//const sumReducer = (a, { grade }) => a + grade;

const studentGrades = arrStudents.map((e) => e.grade);
const studentPassingGrades = passingStudents.map((e) => e.grade);
const studentFailingsGrades = failingStudent.map((e) => e.grade);

//console.log(studentGrades, studentPassingGrades, studentFailingsGrades);

const averageStudents = studentGrades.reduce(sum, 0) / studentGrades.length;
console.log(averageStudents);

const averagePassingStudents =
  studentPassingGrades.reduce(sum, 0) / studentPassingGrades.length;
console.log(averagePassingStudents);

const averageFailingStudents =
  studentFailingsGrades.reduce(sum, 0) / studentFailingsGrades.length;
console.log(averageFailingStudents);

console.clear();

const averageOptimizedFunction = (array) => {
  let initialValue = {
    counterApproved: 0,
    sumApproved: 0,
    avgApproved: 0,
    counterNotApproved: 0,
    sumNotApproved: 0,
    avgNotApproved: 0,
    counterAll: 0,
    sumAll: 0,
    avgAll: 0,
  };
  const result = array.reduce((acc, student) => {
    if (student.grade >= 10) {
      acc.counterApproved++;
      acc.sumApproved += student.grade;
    } else {
      acc.counterNotApproved++;
      acc.sumNotApproved += student.grade;
    }
    return acc;
  }, initialValue);
  result.avgApproved = result.sumApproved / result.counterApproved;
  result.avgNotApproved = result.sumNotApproved / result.counterNotApproved;
  result.counterAll = result.counterApproved + result.counterNotApproved;
  result.sumAll = result.sumApproved + result.sumNotApproved;
  result.avgAll = result.sumAll / result.counterAll;
  return result;
};
averageOptimized = averageOptimizedFunction(arrStudents);
console.log("Average grade of all students:", averageOptimized.avgAll);
console.log(
  "Average grade of approved students:",
  averageOptimized.avgApproved
);
console.log(
  "Average grade of notApproved students:",
  averageOptimized.avgNotApproved
);

console.clear();

const x = [...arrStudents]
  .sort((a, b) => a.grade - b.grade)
  .map((e) => {
    e.status = e.grade >= 10 ? "approved" : "not approved";
  });

console.log(x);

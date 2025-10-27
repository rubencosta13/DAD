const comparisonValues = ["1", 1, 1.0, 0, true, false, null];

const tables = [[], [], [], []];

for (let left of comparisonValues) {
  const lineEquality = [];
  const lineStrictEquality = [];
  const lineInequality = [];
  const lineStrictInequality = [];
  for (let right of comparisonValues) {
    lineEquality.push(left == right);
    lineStrictEquality.push(left === right);
    lineInequality.push(left != right);
    lineStrictInequality.push(left !== right);
  }
  tables[0].push(lineEquality);
  tables[1].push(lineStrictEquality);
  tables[2].push(lineInequality);
  tables[3].push(lineStrictInequality);
}

console.log("Equality Table ==");
console.table(tables[0]);
console.log("Strict Equality Table ===");
console.table(tables[1]);
console.log("Inequality Table !=");
console.table(tables[2]);
console.log("Strict Inequality Table !==");
console.table(tables[3]);

console.clear();

let values3 = [
  true,
  false,
  null,
  undefined,
  1,
  1.0,
  1n,
  0,
  0.0,
  -0,
  0n,
  NaN,
  Infinity,
  "",
  " ",
  "a",
  "1",
  "0",
  [],
  [2],
  {},
  { a: 1 },
];

const tableDefaults = [];

for (let left of values3) {
  tableDefaults.push([left ?? "default", left || "default"]);
}

console.table(tableDefaults);

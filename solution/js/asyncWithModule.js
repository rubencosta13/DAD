import simulatedFetch from "./modules/simulateHttpRequest.js";
import { showArrayOnTable } from "./modules/tables.js";

showArrayOnTable("data-table-1", []);
showArrayOnTable("data-table-2", []);

const fetchStudents = async () => {
  try {
    const request = await simulatedFetch("students");
    const student = request.data;
    console.log("Students: ", student);
    showArrayOnTable("data-table-1", student);
    return student;
  } catch (error) {
    console.log("Caught an error: " + error.message);
  }
};
console.clear();
fetchStudents();

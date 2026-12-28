use("studentDB");

db.students.insertMany([
  { rollNo: "ECE101", name: "Aarav", age: 20, branch: "ECE" },
  { rollNo: "ECE102", name: "Diya", age: 21, branch: "ECE" },
  { rollNo: "ECE103", name: "Kabir", age: 22, branch: "IT" },
  { rollNo: "ECE104", name: "Meera", age: 19, branch: "ECE" },
  { rollNo: "ECE105", name: "Rohan", age: 23, branch: "IT" }
]);

// Read all students
db.students.find();

// Find students older than 20
db.students.find({ age: { $gt: 20 } });

// Update one student's age
db.students.updateOne(
  { rollNo: "ECE102" },
  { $set: { age: 22 } }
);
db.students.findOne({ rollNo: "ECE102" });

// Delete one student
db.students.deleteOne({ rollNo: "ECE104" });
db.students.find();

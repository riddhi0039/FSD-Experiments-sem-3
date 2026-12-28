// Run these commands in mongosh (or copy/paste one by one).
use("studentDB");
db.createCollection("students");
db.students.insertOne({
  rollNo: "ECE001",
  name: "Aarav Sharma",
  age: 20,
  branch: "ECE"
});
show dbs;
show collections;
db.students.find();

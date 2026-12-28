# Experiment 8: MongoDB CRUD Operations Using mongosh

**Aim:** Insert five student documents, query age greater than 20, update age with `$set`, and delete one record.

## Run
1. Start MongoDB and open `mongosh`.
2. Open/copy `crud.js` into mongosh (or run `mongosh < crud.js` from a terminal where the shell is available).
3. If rerunning, note that the five fixed roll numbers may already exist. Clear only this experiment's test data first if required: `db.students.deleteMany({rollNo: /^ECE10[1-5]$/})`.

## Expected verification
- `insertMany()` inserts five records.
- `find({age: {$gt: 20}})` returns students older than 20.
- `updateOne()` changes ECE102 age to 22 using `$set`.
- `deleteOne()` removes ECE104; four records from this test batch remain (unless the collection already had other records).

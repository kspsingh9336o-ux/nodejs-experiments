'use strict';

const mongoose = require('mongoose');
const connectToDatabase = require('./db');
const Student = require('./models/Student');

const sampleStudent = {
  name: 'Experiment 7 Sample Student',
  email: 'experiment-7-sample@example.invalid',
  rollNumber: 'EXP7-001',
  course: 'Node.js',
  age: 20,
};

async function ensureStudentsCollection() {
  const collectionName = Student.collection.collectionName;
  const collectionExists = await mongoose.connection.db
    .listCollections({ name: collectionName }, { nameOnly: true })
    .hasNext();

  if (!collectionExists) {
    await Student.createCollection();
    console.log(`Created collection "${collectionName}".`);
  } else {
    console.log(`Collection "${collectionName}" already exists.`);
  }
}

async function runDemo() {
  const connection = await connectToDatabase();
  console.log(`Connected to database "${connection.name}".`);
  await ensureStudentsCollection();

  const student = await Student.findOneAndUpdate(
    { email: sampleStudent.email },
    { $set: sampleStudent },
    {
      new: true,
      runValidators: true,
      setDefaultsOnInsert: true,
      upsert: true,
    },
  )
    .select('name email rollNumber course age createdAt')
    .lean();

  console.log(`Sample student inserted or refreshed: ${JSON.stringify(student)}`);

  const studentsAged20OrOlder = await Student.countDocuments({ age: { $gte: 20 } });
  console.log(`Students aged 20 or older: ${studentsAged20OrOlder}`);
}

async function main() {
  try {
    await runDemo();
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB.');
  } catch (error) {
    console.error(`Experiment 7 failed (${error.name}): ${error.message}`);
    process.exitCode = 1;

    if (mongoose.connection.readyState !== 0) {
      try {
        await mongoose.disconnect();
      } catch (disconnectError) {
        console.error(`MongoDB disconnect failed (${disconnectError.name}): ${disconnectError.message}`);
      }
    }
  }
}

main();

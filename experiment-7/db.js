'use strict';

const path = require('node:path');
const mongoose = require('mongoose');

require('dotenv').config({ path: path.join(__dirname, '.env') });

const DEFAULT_MONGODB_URI = 'mongodb://127.0.0.1:27017/studentDB';

async function connectToDatabase() {
  const uri = process.env.MONGODB_URI || DEFAULT_MONGODB_URI;
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
  return mongoose.connection;
}

module.exports = connectToDatabase;

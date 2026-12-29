# Experiment 7 Verification

## Syntax and script checks

Commands:

```powershell
node --check experiment-7\db.js
node --check experiment-7\models\Student.js
node --check experiment-7\seed-or-demo.js
```

Observed output:

```text
PASS: node --check experiment-7\db.js
PASS: node --check experiment-7\models\Student.js
PASS: node --check experiment-7\seed-or-demo.js
```

The root `exp7` npm script was also checked against `package.json`:

```text
PASS: exp7 npm script is configured
```

An offline Mongoose schema check confirmed the explicit collection name, timestamp default, and age validation:

```text
PASS: model targets students and valid records receive createdAt
PASS: schema rejects negative age
```

## MongoDB availability and execution result

MongoDB was not available in this environment. The availability check reported:

```text
mongod_available=False
mongosh_available=False
MONGODB_URI_configured=False
localhost_27017_reachable=False
```

The real `npm run exp7` attempt exited with code `1`. Its exact output was:

```text
> nodejs-experiments@1.0.0 exp7
> node experiment-7/seed-or-demo.js

Experiment 7 failed (MongooseServerSelectionError): connect ECONNREFUSED 127.0.0.1:27017
```

No live database operations or successful MongoDB connection are claimed.

## Run when MongoDB is available

For local MongoDB, start the MongoDB service and copy the example settings:

```powershell
Copy-Item experiment-7\.env.example experiment-7\.env
npm run exp7
```

The default URI is `mongodb://127.0.0.1:27017/studentDB`. For Atlas, set `MONGODB_URI` in `experiment-7\.env` to the Atlas connection URI with `/studentDB` as its database path, then run `npm run exp7`. Do not put real credentials in `.env.example` or commit `.env`.

Expected output on a successful connection (Mongo-generated ID/date and the matching student count vary):

```text
> nodejs-experiments@1.0.0 exp7
> node experiment-7/seed-or-demo.js

Connected to database "studentDB".
Created collection "students".
Sample student inserted or refreshed: {"_id":"<generated ObjectId>","name":"Experiment 7 Sample Student","email":"experiment-7-sample@example.invalid","rollNumber":"EXP7-001","course":"Node.js","age":20,"createdAt":"<generated ISO date>"}
Students aged 20 or older: <count>
Disconnected from MongoDB.
```

On later runs, `Created collection "students".` is replaced by `Collection "students" already exists.` The sample is upserted by its stable email address to avoid adding another sample on reruns.

## Ignore-rule check

Observed output:

```text
PASS: .gitignore excludes node_modules/
PASS: .gitignore excludes .env
PASS: .gitignore excludes .env.local
No experiment-7\.env file was created.
No temporary or secret files were created.
```

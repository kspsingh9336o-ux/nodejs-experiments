# Node.js Lab Experiments

Install the dependencies once from the repository root:

```bash
npm install
```

Run an experiment with its npm script:

| Experiment | Run command | What it demonstrates |
| --- | --- | --- |
| 1.1 Custom event emitter | `npm run exp1:emitter` | Emits custom `greet` and `exit` events. The `exit` event is only a custom event; it does not stop Node.js. |
| 1.2 DOM-like events | `npm run exp1:dom` | Adds, dispatches, and removes a DOM-style listener using Node.js `events`. |
| 1.3 Event loop | `npm run exp1:loop` | Shows synchronous work, `process.nextTick`, `setTimeout`, and `setImmediate`. Timer/immediate ordering can vary. |
| 2. File CRUD | `npm run exp2` | Creates, reads, updates, and deletes `experiment-2/sample.txt`. |
| 3. HTTP server | `npm run exp3` | Starts a basic HTTP server at `http://localhost:3000` and responds with `Hello World`. |
| 4. GraphQL API | `npm run exp4` | Starts GraphiQL at `http://localhost:4000/graphql`. Try `{ hello }` or `{ greeting(name: "Node.js") }`. |
| 5. REST API | `npm run exp5` | Starts an Express API at `http://localhost:5000`. |
| 6. Express middleware | `npm run exp6` | Starts an Express server at `http://localhost:8085` with request metadata and JSON parsing middleware. |
| 7. MongoDB student collection | `npm run exp7` | Connects to `studentDB`, ensures the `students` collection exists, and idempotently seeds a sample student. |
| 8. MongoDB CRUD commands | Open `mongosh` and run the commands in `experiment-8/crud-commands.js` | Inserts five students, queries them, updates Diya, deletes Meera, and displays the final collection. |
| 9. Student REST API | `npm run exp9` or `npm run exp9:dev` | Starts an Express and Mongoose API at `http://localhost:3000`. |
| Assignment 1: Product Management API | `npm run assign1` | Starts an in-memory Express API at `http://localhost:8080`. |
| Assignment 2: Library Management System | `npm run assign2` | Starts the library UI and API at `http://localhost:8081`. |
| Assignment 3: Static File & Custom Header Server | `npm run assign3` | Starts a built-in Node.js HTTP server at `http://localhost:8082`. |
| Assignment 4: Railway Ticket Booking GraphQL API | `npm run assign4` | Starts GraphiQL at `http://localhost:8083/graphql`. |
| Assignment 5: Student Records REST API | `npm run assign5` | Starts a MongoDB-backed Express API at `http://localhost:8084`. |

## Assignment 5: Student Records REST API

Install dependencies once from the repository root with `npm install`, then ensure MongoDB is running locally or set `MONGODB_URI` to a reachable MongoDB URI. Copy `assignment-5/.env.example` to `assignment-5/.env` and edit the values if needed. The `.env` file is ignored by Git.

PowerShell:

```powershell
Copy-Item assignment-5\.env.example assignment-5\.env
```

Start the API:

```bash
npm run assign5
```

The default URL is `http://localhost:8084/`; the API uses `mongodb://127.0.0.1:27017/assignment5_students` unless `MONGODB_URI` is set. The root route lists available endpoints.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/students` | Create a student; requires `name`, `email`, `age` (at least 18), and `course`; email must be unique |
| `GET` | `/students` | List students; optionally filter with `?minAge=20` |
| `GET` | `/students/:id` | Fetch a student; invalid IDs return `400`, missing students return `404` |
| `PUT` | `/students/:id` | Update student fields; validates updates and returns `404` when missing |
| `DELETE` | `/students/:id` | Delete a student; returns `404` when missing |

Captured test status and commands: [Assignment 5 output and verification notes](./assignment-5/OUTPUT.md).

## Assignment 4: Railway Ticket Booking GraphQL API

Start the server from the repository root:

```bash
npm run assign4
```

Open GraphiQL at `http://localhost:8083/graphql`; the root URL `http://localhost:8083/` provides API information. Set `PORT` to use another port. Trains, passengers, and bookings are held in memory and reset when the server restarts.

Example query:

```graphql
query {
  searchTrains(source: "Bengaluru", destination: "New Delhi") {
    id
    trainNumber
    name
    availableSeats
  }
}
```

Example booking mutation:

```graphql
mutation {
  bookTicket(input: {
    trainId: "T101"
    passengerId: "P103"
    seatClass: AC_3
  }) {
    pnr
    seatClass
    status
    train { name availableSeats }
    passenger { name }
  }
}
```

The API provides `searchTrains(source, destination)`, `bookingByPNR(pnr)`, `bookTicket(input)`, and `cancelTicket(pnr)`. Routes are searched case-insensitively; booking validates the passenger, train, and remaining seats; cancellation restores one seat.

Captured test output: [Assignment 4 GraphQL results](./assignment-4/OUTPUT.md).

## Assignment 3: Static File & Custom Header Server

Run the server from the repository root:

```bash
npm run assign3
```

Open `http://localhost:8082/` or set `PORT` to use another port. Every response includes a `Cache-Control` header and the custom `X-Powered-By-Assignment: Assignment-3` header.

| Method | Endpoint | Response |
| --- | --- | --- |
| `GET` | `/` | Plain-text greeting (`200 OK`) |
| `GET` | `/about` | Simple HTML page (`200 OK`) |
| `GET` | `/info` | JSON with server and request metadata (`200 OK`) |
| Any other request | `/*` | JSON Not Found error (`404 Not Found`) |

Captured test output: [Assignment 3 server results](./assignment-3/OUTPUT.md).

## Assignment 2: Library Management System

Run the server from the repository root:

```bash
npm run assign2
```

Open `http://localhost:8081/` in a browser. Set `PORT` to use another port. The responsive browser interface supports viewing and searching/filtering books, adding and editing books, and deleting books with confirmation. Data is stored in memory and resets when the server restarts.

The JSON API is also available at:

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Check API status |
| `GET` | `/api/books` | List all books |
| `POST` | `/api/books` | Add a book; requires `title`, `author`, `category`, and `isbn` |
| `PUT` | `/api/books/:id` | Update a book by ID; returns `404` if it does not exist |
| `DELETE` | `/api/books/:id` | Delete a book by ID; returns `404` if it does not exist |

The `available` boolean may be used when creating or updating a book; the API also returns a readable `status` (`Available` or `Checked out`). New books default to available.

Captured test output: [Assignment 2 API and UI results](./assignment-2/OUTPUT.md).

## Assignment 1: Product Management REST API

Start the server from the repository root:

```bash
npm run assign1
```

The API listens on port `8080` by default. Set `PORT` to use another port. Products are stored in memory and reset when the server restarts. Send JSON request bodies with the `Content-Type: application/json` header. A product creation body looks like:

```json
{
  "name": "Desk Lamp",
  "category": "Home",
  "price": 29.99,
  "quantity": 12
}
```

The server assigns each new product an `id`. Available endpoints:

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/products` | List all products |
| `GET` | `/products/category/:category` | List products in a category (case-insensitive); returns `404` if none match |
| `GET` | `/products/:id` | Get a product by ID; returns `404` if it does not exist |
| `POST` | `/products` | Create a product; requires `name`, `category`, `price`, and `quantity` |
| `PUT` | `/products/:id` | Update a product by ID; returns `404` if it does not exist |
| `DELETE` | `/products/:id` | Delete a product by ID; returns `404` if it does not exist |

Captured test output: [Assignment 1 API results](./assignment-1/OUTPUT.md).

## Experiment 5: In-memory REST API

The Experiment 5 REST API supports:

- `GET /api/items` — list all items
- `GET /api/items/:id` — get one item
- `POST /api/items` — create an item with a JSON body such as `{"name":"Notebook"}`
- `PUT /api/items/:id` — replace an item's name with a JSON body such as `{"name":"Updated notebook"}`
- `DELETE /api/items/:id` — delete an item

Experiment 5 stores data in memory, so its items reset when the process restarts.

## Experiment 6: Express middleware

Install dependencies from the repository root with `npm install`, then start the server:

```bash
npm run exp6
```

Open `http://localhost:8085/` for a browser-friendly route overview. Set `PORT` to use another port. Application middleware adds an `X-Experiment` response header and records the request time; Express JSON middleware parses request bodies.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/` | Show the experiment and available routes |
| `GET` | `/api/status` | Return a status message, request method, and middleware-recorded timestamp |
| `POST` | `/api/echo` | Return the parsed JSON body in a `received` property |
| Any other request | `/*` | Return a JSON `404` error |

Captured syntax and live smoke-test results: [Experiment 6 output](./experiment-6/OUTPUT.md).

## Experiment 7: MongoDB setup and student records

Install the repository dependencies with `npm install`, then start MongoDB locally or prepare a MongoDB Atlas connection string with access to the `studentDB` database. The experiment uses Mongoose and the `students` collection.

Copy the example configuration and edit `MONGODB_URI` if needed. For Atlas, use the URI supplied by Atlas and include `/studentDB` as the database path.

PowerShell:

```powershell
Copy-Item experiment-7\.env.example experiment-7\.env
```

The `.env` file is ignored by Git. If `MONGODB_URI` is not set in the environment or `experiment-7\.env`, the script connects to `mongodb://127.0.0.1:27017/studentDB`.

Run the demo from the repository root:

```bash
npm run exp7
```

The script creates `students` if it does not exist and upserts the same sample student by email, so reruns do not insert duplicate sample records. It then reports the seeded student and the number of students aged 20 or older. The schema includes `name`, `email`, `rollNumber`, `course`, `age`, and `createdAt`.

Captured syntax checks, database availability, and run instructions: [Experiment 7 output](./experiment-7/OUTPUT.md).

## Experiment 8: MongoDB CRUD commands

Install and start MongoDB, then open the MongoDB shell:

```bash
mongosh
```

Run the commands from `experiment-8/crud-commands.js` in the shell. They select `studentDB`, insert five student documents, list all students, filter students older than 20, update Diya's age to 22, delete Meera, and show the final collection.

## Experiment 9: Student REST API

Install and start MongoDB locally. The API connects to `mongodb://127.0.0.1:27017/studentDB`.
Start the server with `npm run exp9`, or use `npm run exp9:dev` to restart it automatically when files change. It listens on port `3000`. Send JSON request bodies with the `Content-Type: application/json` header.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/students` | Create a student. JSON body: `{"name":"Diya","age":21}` |
| `GET` | `/students` | List all students |
| `GET` | `/students/:id` | Get a student by MongoDB ID |
| `PUT` | `/students/:id` | Update a student's `name` and/or `age` |
| `DELETE` | `/students/:id` | Delete a student |

Stop a running server with `Ctrl+C`.

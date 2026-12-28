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
| 8. MongoDB CRUD commands | Open `mongosh` and run the commands in `experiment-8/crud-commands.js` | Inserts five students, queries them, updates Diya, deletes Meera, and displays the final collection. |
| 9. Student REST API | `npm run exp9` or `npm run exp9:dev` | Starts an Express and Mongoose API at `http://localhost:3000`. |

## Experiment 5: In-memory REST API

The Experiment 5 REST API supports:

- `GET /api/items` — list all items
- `GET /api/items/:id` — get one item
- `POST /api/items` — create an item with a JSON body such as `{"name":"Notebook"}`
- `PUT /api/items/:id` — replace an item's name with a JSON body such as `{"name":"Updated notebook"}`
- `DELETE /api/items/:id` — delete an item

Experiment 5 stores data in memory, so its items reset when the process restarts.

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

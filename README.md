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

The REST API supports:

- `GET /api/items` — list all items
- `GET /api/items/:id` — get one item
- `POST /api/items` — create an item with a JSON body such as `{"name":"Notebook"}`
- `PUT /api/items/:id` — replace an item's name with a JSON body such as `{"name":"Updated notebook"}`
- `DELETE /api/items/:id` — delete an item

Set the `PORT` environment variable to use a different server port. Stop a running server with `Ctrl+C`. The REST API stores data in memory, so its items reset when the process restarts.

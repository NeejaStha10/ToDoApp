
# ToDo REST API

A REST API developed using Node.js, Express, MongoDB, and Mongoose for managing daily tasks. This project was developed for the CSE 230 Web Design and Development Week 7 assignment.

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- Nodemon
- Postman
- MongoDB Compass

## Features

- Create new tasks
- Retrieve all tasks
- Retrieve individual tasks by ID
- Filter completed and incomplete tasks
- Update existing tasks
- Delete tasks
- Input validation
- Global error handling
- Persistent database storage
- Automatic creation and update timestamps

## Installation and Setup

### 1. Install dependencies

Open the server folder in the terminal and run:

```bash
npm install
```

### 2. Configure MongoDB

Make sure MongoDB is installed and running locally.

Create a database named `tasksdb` and a collection named `tasks` using MongoDB Compass.

### 3. Configure environment variables

Create a `.env` file inside the server folder and add:

```env
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/tasksdb
```

### 4. Start the server

```bash
npm run dev
```

Alternatively, start the server without Nodemon:

```bash
npm start
```

The API will be available at:

http://localhost:5001

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/tasks | Create a task |
| GET | /api/tasks | Retrieve all tasks |
| GET | /api/tasks?completed=true | Retrieve completed tasks |
| GET | /api/tasks?completed=false | Retrieve incomplete tasks |
| GET | /api/tasks/:id | Retrieve an individual task |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

## Sample Request Body

The following JSON can be used when creating or updating a task:

```json
{
    "title": "Complete Assignment",
    "description": "Complete the Web Development assignment",
    "isCompleted": false,
    "dueDate": "2026-12-15"
}
```

## Task Data Model

| Field | Type | Description |
|-------|------|-------------|
| _id | ObjectId | Automatically generated unique ID |
| title | String | Required, trimmed, maximum 100 characters |
| description | String | Optional task description |
| isCompleted | Boolean | Defaults to false |
| dueDate | Date | Optional due date |
| createdAt | Date | Automatically generated |
| updatedAt | Date | Automatically updated |

## HTTP Status Codes

| Status Code | Description |
|-------------|-------------|
| 200 | Successful request |
| 201 | Task created successfully |
| 400 | Invalid request or validation error |
| 404 | Task or route not found |
| 500 | Internal server error |

## Project Structure

```text
server/
├── config/
│   └── db.js
├── model/
│   └── task.js
├── routes/
│   └── taskRoutes.js
├── test/
│   └── errorHandler.test.js
├── .env
├── .gitignore
├── index.js
├── package.json
├── package-lock.json
├── ToDoAPI.postman_collection.json
└── README.md
```

## API Testing

Import `ToDoAPI.postman_collection.json` into Postman.

Make sure the server is running before executing the collection.

The collection contains 13 requests covering CRUD operations, filtering, validation, and error handling. The collection automatically stores the generated task ID for subsequent requests.

Run the entire collection in its existing order.

### Automated Error Handling Test

Run the following command to test unexpected server errors:

```bash
npm test
```

## Testing Results

- Postman requests: 13
- Postman tests passed: 24/24
- Automated server error test: 1/1 passed
- Failed tests: 0
- Reported dependency vulnerabilities: 0 at the time of testing

## Author

Neeja Shrestha

International American University (IAU)

CSE 230: Web Design and Development

# HMCTS Task Management Frontend

This is the frontend application for the **HMCTS Task Management** project, built with **React.js**.
It connects to a backend API to manage tasks including creating, updating, and deleting.

---

## Features

- View all tasks
- Create a new task
- Update task status (`to-do`, `in-progress`, `done`)
- Delete a task
- Responsive user interface

---

## Tech Stack

- React.js
- Axios
- CSS Modules
- MongoDB (via backend API)

---

## Getting Started

1. Clone the repository

```bash
git clone https://github.com/arzucaner/hmcts-task-frontend.git
cd hmcts-task-frontend
```

2. Install dependencies

`npm install`

3. Configure Environment Variables

Create a `.env` file in the root directory:

`REACT_APP_API_URL=http://localhost:5000/tasks`

This allows the frontend to communicate with the backend API.

4. Start the application
   `npm start`

   By default, it will run at `http://localhost:3000`

## Backend API

This project requires the backend API to be running at:

`http://localhost:5000/tasks`

The backend repository is available [here](https://github.com/arzucaner/hmcts-task-backend).

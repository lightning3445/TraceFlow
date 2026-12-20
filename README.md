 <h1 align="center">
  TraceFlow – Full-Stack Bug Tracking & Issue Management System
</h1>

<p align="center">
  A modern full-stack application to report, manage, assign, and track software issues efficiently.
</p>

<p align="center">
  <a href="https://react.dev/" title="React - Frontend">
    <img src="https://cdn.simpleicons.org/react/61DAFB" width="42" height="42" alt="React" />
    <br />
    <strong>React</strong>
    <br />
    Frontend
  </a>
  &nbsp;&nbsp;&nbsp;

  <a href="https://nodejs.org/" title="Node.js - Backend">
    <img src="https://cdn.simpleicons.org/nodedotjs/5FA04E" width="42" height="42" alt="Node.js" />
    <br />
    <strong>Node.js</strong>
    <br />
    Backend
  </a>
  &nbsp;&nbsp;&nbsp;

  <a href="https://expressjs.com/" title="Express.js - API">
    <img src="https://cdn.simpleicons.org/express/000000" width="42" height="42" alt="Express.js" />
    <br />
    <strong>Express.js</strong>
    <br />
    API
  </a>
  &nbsp;&nbsp;&nbsp;

  <a href="https://www.mongodb.com/" title="MongoDB - Database">
    <img src="https://cdn.simpleicons.org/mongodb/47A248" width="42" height="42" alt="MongoDB" />
    <br />
    <strong>MongoDB</strong>
    <br />
    Database
  </a>
  &nbsp;&nbsp;&nbsp;

  <a href="https://tailwindcss.com/" title="Tailwind CSS - Styling">
    <img src="https://cdn.simpleicons.org/tailwindcss/06B6D4" width="42" height="42" alt="Tailwind CSS" />
    <br />
    <strong>Tailwind CSS</strong>
    <br />
    Styling
  </a>
</p>
---

## 📌 About the Project

**TraceFlow** is a full-stack Bug Tracking and Issue Management System designed to simplify how development teams report, assign, manage, and monitor software issues.

It provides separate interfaces for Administrators and Employees, helping teams manage issues, track progress, and maintain visibility over ongoing development tasks.

## ✨ Key Features

### 👨‍💼 Admin Portal

- Dashboard with issue statistics and overview.
- Create, view, update, and delete issues.
- Assign issues to employees.
- Manage employee records.
- Track issue priority and status.
- Search and filter issues.

### 👨‍💻 Employee Portal

- Dedicated employee dashboard.
- View assigned issues.
- Track issue status and priority.
- Access relevant issue details.

### 🎨 UI & Experience

- Responsive user interface.
- Light and Dark theme support.
- Clean dashboard layouts.
- Interactive navigation.
- Organized issue management interface.

## 🛠️ Tech Stack

| Technology        | Purpose              |
| ----------------- | -------------------- |
| React.js          | Frontend development |
| JavaScript (ES6+) | Application logic    |
| Tailwind CSS      | UI styling           |
| React Router DOM  | Client-side routing  |
| Context API       | State management     |
| Node.js           | Backend runtime      |
| Express.js        | REST API development |
| MongoDB           | Database             |
| Mongoose          | Database modeling    |
| Axios             | API communication    |
| Lucide React      | Icons                |

## 📂 Project Structure

```text
TraceFlow/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── api/
│   │   └── ...
│   └── package.json
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── ...
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Getting Started

Follow these steps to run TraceFlow locally.

### Prerequisites

- Node.js and npm
- MongoDB installed locally or a MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/lightning3445/TraceFlow.git
```

### 2. Navigate to the Project

```bash
cd TraceFlow
```

### 3. Setup the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder and configure your MongoDB connection string and other environment variables required by the backend.

Start the backend using the development script configured in `backend/package.json`.

### 4. Setup the Frontend

Open another terminal from the project root:

```bash
cd TraceFlow/frontend
npm install
npm run dev
```

### 5. Database Configuration

Make sure MongoDB is running locally or configure your MongoDB Atlas connection string in the backend environment variables.

## 🖥️ Application Screenshots

Add screenshots of the application below to showcase its interface.

| Welcome Page                     | Admin Dashboard                     |
| -------------------------------- | ----------------------------------- |
| Add welcome page screenshot here | Add admin dashboard screenshot here |

| Employee Dashboard                     | Issue Management                     |
| -------------------------------------- | ------------------------------------ |
| Add employee dashboard screenshot here | Add issue management screenshot here |

## 🎯 Project Goals

- Practice full-stack application development.
- Understand frontend and backend integration.
- Build and consume REST APIs.
- Work with MongoDB and Mongoose.
- Implement issue management workflows.
- Develop responsive and reusable UI components.

## 👨‍💻 Developer

**Dhruv Gupta**

B.Sc. IT Graduate | Full-Stack Developer

- GitHub: [@lightning3445](https://github.com/lightning3445)
- Project Repository: [TraceFlow](https://github.com/lightning3445/TraceFlow)

---

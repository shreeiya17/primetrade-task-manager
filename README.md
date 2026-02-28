# PrimeTrade Intern Assignment: Task Manager

Hi PrimeTrade team! This is my submission for the Frontend Developer Internship. 

My background is heavily rooted in C++ and competitive programming, so I loved the challenge of applying that focus on logic and data structures to a full-stack React and Node application. I built this from scratch, keeping the architecture clean and the TypeScript typing strict.

# What's Inside
* **Secure Auth:** JWT-based login and registration with hashed passwords.
* **Task CRUD:** A personalized dashboard where users can manage their own tasks.
* **Protected Routes:** Frontend route guards to prevent unauthenticated access.
* **Error Handling:** Graceful API error handling using Axios interceptors.

## Tech Stack
* **Frontend:** React (Vite), TypeScript, React Router
* **Backend:** Node.js, Express, TypeScript
* **Database:** MongoDB Atlas

---

## How to Run It Locally

### 1. Start the Backend
Open a terminal and navigate to the backend:
```bash
cd backend
npm install
```
Create a .env file in the backend folder:
    PORT=8000
    MONGO_URI=your_mongodb_connection_string
    JWT_SECRET=super_secret_key_123
    JWT_EXPIRE=1d

Run the server: npm run dev

### 2. Start the Frontend
Open a terminal and navigate to the frontend:
```bash
cd frontend
npm install
npm run dev
```
The app will open instantly at http://localhost:5173.

## Testing the API
I have included a postman_collection.json file in the root folder. You can import this directly into Postman to test all the endpoints instantly.

Thanks for the opportunity!
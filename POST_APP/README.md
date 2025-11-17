This project is a full-stack web application built using the MERN stack (MongoDB, Express, React, Node.js).
It provides complete CRUD (Create, Read, Update, Delete) functionality for managing blog posts and demonstrates a clean separation between client and server components.

1. Project Overview

The application allows users to:

Create new blog posts

View all existing posts

Edit an existing post

Delete a post (with confirmation)

The frontend communicates with the backend through a RESTful API, and all posts are stored in a MongoDB database.
The interface is built using React + Material UI, providing a clean and modern user experience.

2. Technologies Used
Frontend

React (Vite)

Material UI (MUI v5)

Axios

JavaScript (ES Modules)

Backend

Node.js

Express.js

MongoDB

Mongoose

CORS

dotenv

3. Project Structure
POST_APP/
│
├── client/       # React frontend
│   ├── src/
│   ├── public/
│   └── package.json
│
├── server/       # Express backend
│   ├── server.js
│   ├── .env
│   └── package.json
│
└── README.md

4. Backend Setup (server)
Step 1 — Navigate into the server folder
cd server

Step 2 — Install dependencies
pnpm install

Step 3 — Create a .env file

Inside the server/ directory, create a file named .env with the following content:

MONGO_URI=mongodb://127.0.0.1:27017/post_app_db
PORT=5000

Step 4 — Start the backend
pnpm start


If successful, you should see:

Server running on port 5000
MongoDB connected

5. API Endpoints
Method	Route	Description
GET	/posts	Fetch all posts
POST	/posts	Create a new post
PUT	/posts/:id	Update a post by its ID
DELETE	/posts/:id	Delete a post by its ID

All responses are returned in JSON format.

6. Frontend Setup (client)
Step 1 — Navigate into the client folder
cd client

Step 2 — Install dependencies
pnpm install

Step 3 — Start the frontend
pnpm dev


The application will be available at:

http://localhost:5173


Make sure the backend (http://localhost:5000) is running before starting the frontend.

7. Application Features

Full CRUD operations:

Create posts

Read posts

Update posts

Delete posts

Client-side validation for required fields

Server-side validation for API requests

Confirmation dialog before deleting a post

Clean interface built with Material UI components

Organized MERN project folder structure

Error handling for both frontend and backend requests

8. How to Run the Full Project
Terminal 1 — Run the backend
cd server
pnpm start

Terminal 2 — Run the frontend
cd client
pnpm dev


Then open:

http://localhost:5173

9. Deliverables (Assignment Requirements)

This project fulfills the following requirements:

Complete CRUD functionality

MongoDB database integration

REST API implemented using Express

React frontend with forms and dynamic rendering

Edit and delete operations fully functional

Confirmation prompt before deleting

Material UI interface

Client and server validation

Clear folder structure (client + server)

README with setup instructions

Ready for submission as a GitHub repository

10. License

This project is intended for educational purposes.
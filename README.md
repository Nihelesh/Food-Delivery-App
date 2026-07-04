# Food Delivery App

A full-stack food delivery web application built with React, Express, and MongoDB. The app includes menu browsing, user signup, cart/checkout flow, and order storage through a Node.js backend.

## Features

- Food menu display with pizza items
- User signup flow
- Cart and checkout pages
- Order submission to backend
- Express API connected to MongoDB

## Tech Stack

- Frontend: React, React Router, Bootstrap, Axios
- Backend: Node.js, Express, MongoDB
- Database: MongoDB

## Project Structure

```text
Food Delivery/
+-- client/      # React frontend
+-- server/      # Express backend
+-- Images/      # Project images
```

## Prerequisites

- Node.js
- npm
- MongoDB running locally

The backend expects MongoDB at:

```text
mongodb://127.0.0.1:27017
```

It uses the database name:

```text
FoodDelivery
```

## Run Locally

Install and start the backend:

```bash
cd server
npm install
npm start
```

The server runs on:

```text
http://localhost:8000
```

Install and start the frontend in a separate terminal:

```bash
cd client
npm install
npm start
```

The React app runs on:

```text
http://localhost:3000
```

## Available Backend Routes

- `GET /` - Check if the server is running
- `GET /users` - Get stored users
- `POST /signup` - Create a user account
- `POST /orders` - Store an order

## Repository

GitHub: https://github.com/Nihelesh/Food-Delivery-App

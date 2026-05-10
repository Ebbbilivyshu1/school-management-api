# School Management API

A RESTful API built using Node.js, Express.js, and MySQL for managing school data.

The system allows users to:

- Add new schools
- Retrieve schools sorted by proximity to a user location

---

# Tech Stack

- Node.js
- Express.js
- MySQL
- Express Validator
- dotenv

---

# Project Structure

school-management-api/
│
├── config/
│ └── db.js
│
├── controllers/
│ └── schoolController.js
│
├── routes/
│ └── schoolRoutes.js
│
├── utils/
│ └── distanceCalculator.js
│
├── .env
├── app.js
├── package.json
└── README.md

---

# Database Setup

## Create Database


CREATE DATABASE school_management;


## Use Database


USE school_management;


## Create Table


CREATE TABLE schools (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address VARCHAR(255) NOT NULL,
    latitude FLOAT NOT NULL,
    longitude FLOAT NOT NULL
);


---

# Installation

## Clone Repository


git clone YOUR_GITHUB_REPOSITORY_LINK


## Move Into Project Folder


cd school-management-api


## Install Dependencies


npm install


---

# Environment Variables

Create a `.env` file in the root directory.


PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=school_management


---

# Run Project

## Development Mode


npm run dev


## Production Mode


npm start


---

# API Endpoints

## 1. Add School

### Endpoint


POST /addSchool


### Request Body


{
  "name": "ABC School",
  "address": "Mumbai",
  "latitude": 19.0760,
  "longitude": 72.8777
}


### Success Response


{
  "success": true,
  "message": "School added successfully"
}


### Validation Rules

* Name is required
* Address is required
* Latitude must be between -90 and 90
* Longitude must be between -180 and 180

---

## 2. List Schools

### Endpoint

GET /listSchools?latitude=19.0760&longitude=72.8777


### Success Response


{
  "success": true,
  "schools": [
    {
      "id": 1,
      "name": "ABC School",
      "address": "Mumbai",
      "latitude": 19.076,
      "longitude": 72.8777,
      "distance": "0.00 KM"
    }
  ]
}


### Functionality

* Fetches all schools
* Calculates distance from user location
* Sorts schools by nearest distance

---

# Distance Calculation

The API uses the Haversine Formula to calculate geographical distance between user coordinates and school coordinates.

---

# Deployment

Backend deployed using:

* Render

Database hosted using:

* Railway MySQL

---

# Postman Collection

Postman collection contains:

* Add School API
* List Schools API
* Example requests
* Example responses

---

# Author

Vyshnavi Ebbili





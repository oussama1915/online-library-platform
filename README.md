# Online Library Platform

This is a full-stack web application that allows users to browse, borrow, and purchase books. It also includes an admin side where books can be managed.

## Tech Stack

* Backend: Spring Boot (Java)
* Frontend: React (Vite)
* Database: MySQL
* Security: BCrypt password hashing

## Features

* User registration and login
* Password hashing using BCrypt
* Browse available books
* Borrow and purchase books
* Admin can add, update, and delete books

## Run Locally

### Backend

cd backend
./mvnw spring-boot:run

### Frontend

cd frontend
npm install
npm run dev

## Configuration

Copy the example configuration file:

application.properties.example → application.properties

Then update the database username and password.

## Future Improvements

* JWT authentication


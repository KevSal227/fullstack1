<img width="856" height="542" alt="Screenshot 2026-12-09 at 12 24 23 PM" src="https://github.com/user-attachments/assets/3cfb33b2-257b-4a0c-94d3-ef4396a46260" />
# Salazar Employee Timesheet


<img width="1352" height="819" alt="Screenshot 2026-12-09 at 1 42 16 PM" src="https://github.com/user-attachments/assets/b029c4fd-3f50-4682-b66b-0500c8c34e8c" />
![Uploading Screenshot 2026-12-09 at 12.24.23 PM.png…]()


## link to project 
https://fullstack1-1-cd5k.onrender.com/

### Full-Stack Employee Time Tracking Application

## About the Project

Salazar Employee Timesheet is a full-stack web application I built to practice working with user authentication, databases, and CRUD operations.

The idea behind this project was to create a simple employee portal where users could sign up, log in, and keep track of their time punches.

I started with an existing Node.js authentication boilerplate and customized it to build a timesheet application. This gave me the opportunity to work with both front-end and back-end code while learning how information moves between the browser, server, and database.

## Features

- **User Authentication:** Users can create an account, log in, and access a profile page.
- **Employee Portal:** A dedicated page for viewing and managing time punches.
- **Add Time Punches:** Users can submit a date and time through a form.
- **View Punches:** Saved entries are retrieved from MongoDB and displayed on the profile page.
- **Delete Punches:** Users can remove individual punches using a delete button.
- **Database Integration:** MongoDB is used to store and retrieve punch records.

## Tech Stack

**Front End**

- HTML5
- CSS3
- JavaScript
- Bootstrap
- EJS

**Back End**

- Node.js
- Express.js
- MongoDB
- Mongoose
- Passport.js

## How It Works

1. A user visits the employee portal and selects Login or Signup.
2. After authentication, the user is redirected to their profile.
3. The profile displays saved time punches.
4. The user can enter a date and time to create a new punch.
5. The application sends that information to the Express server, which stores it in MongoDB.
6. The user can delete a punch, and the application removes that record from the database.

## Getting Started

### Prerequisites

- Node.js and npm
- A MongoDB database connection

### Installation

1. Clone the repository:

   `git clone https://github.com/KevSal227/fullstack1.git`
2. Navigate into the project:

   `cd fullstack1`
3. Install dependencies:

   `npm install`
4. Configure the `MONGODB_URI` environment variable with your MongoDB connection string.
5. Start the server:

   `node server.js`
6. Open `http://localhost:8080` in your browser.

**Note:** This project uses an older set of dependencies and may require additional compatibility updates to run in a modern Node.js environment.

## What I Learned

This project helped me get more comfortable connecting the front end to the back end.

Some of the concepts I practiced include:

- Creating routes with Express.js
- Working with GET, POST, and DELETE requests
- Using MongoDB to store and retrieve information
- Identifying database records using MongoDB ObjectIds
- Using EJS to display dynamic information
- Handling user authentication with Passport.js
- Using JavaScript's Fetch API to send requests without reloading the entire page

One of the more important things I worked on was deleting a specific time punch. Instead of identifying a record by its date or time, I used its database ID so the application could target the correct entry.

## Current Limitations and Future Improvements

This is a learning project, and there are still improvements I would like to make:

- Associate each time punch with the employee who created it.
- Add clock-in and clock-out functionality.
- Calculate total hours worked.
- Add options to edit existing entries.
- Improve validation and error handling.
- Update older dependencies and strengthen application security.

## Acknowledgments

The authentication structure was adapted from a Scotch.io authentication tutorial. I customized the application to focus on employee time tracking and implemented the punch creation, display, and deletion functionality.

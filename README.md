# Assignment 3 — Personal Portfolio Management System

## Student Information
- **Name:** [Your Name]
- **Group:** [Your Group]
- **Course:** Backend Development

## Project Description

This project is a Personal Portfolio Management System.

It is a REST API built with Node.js, Express.js and PostgreSQL.

The API allows users to create, read, update and delete professional profiles.

Profile data is stored in a PostgreSQL database.

## Technologies Used

- Node.js
- Express.js
- PostgreSQL
- JavaScript
- pg
- dotenv
- Postman

## Project Structure

```text
assignment3_portfolio_api/
├── config/
│   └── db.js
├── controllers/
│   └── profileController.js
├── database/
│   ├── schema.sql
│   └── seed.sql
├── middleware/
│   └── errorHandler.js
├── models/
│   └── profileModel.js
├── routes/
│   └── profileRoutes.js
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

## Database Setup

1. Create a PostgreSQL database named `portfolio_db`.
2. Open pgAdmin and select the database.
3. Open Query Tool.
4. Execute `database/schema.sql`.
5. Execute `database/seed.sql`.

The database contains a `profiles` table with these fields:

- `id` — profile ID
- `name` — person's name
- `email` — unique email address
- `professional_title` — professional position
- `bio` — short biography
- `created_at` — profile creation date

## Installation

Install project dependencies:

```bash
npm install
```

Create a `.env` file in the project root:

```env
PGHOST=localhost
PGPORT=5432
PGDATABASE=portfolio_db
PGUSER=postgres
PGPASSWORD=your_password
```

Do not upload the `.env` file to GitHub.

## Run the Project

```bash
npm start
```

The server runs at:

`http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/profiles` | Get all profiles |
| GET | `/api/profiles?title=developer` | Filter profiles by title |
| GET | `/api/profiles/:id` | Get one profile |
| POST | `/api/profiles` | Create a profile |
| PUT | `/api/profiles/:id` | Update a profile |
| DELETE | `/api/profiles/:id` | Delete a profile |

## Validation and Error Handling

- Required fields: name, email and professional_title.
- Email format is validated.
- Duplicate emails return `409 Conflict`.
- Missing required fields return `400 Bad Request`.
- Invalid IDs return `400 Bad Request`.
- Missing profiles return `404 Not Found`.
- Successful deletion returns `204 No Content`.
- Unexpected errors return `500 Internal Server Error`.

## Testing Results

The API was tested using Postman.

| Test | Expected result | Result |
|---|---|---|
| Get all profiles | 200 OK | Passed |
| Filter by title | 200 OK | Passed |
| Create profile | 201 Created | Passed |
| Update profile | 200 OK | Passed |
| Delete profile | 204 No Content | Passed |
| Duplicate email | 409 Conflict | Passed |
| Missing required field | 400 Bad Request | Passed |
| Get deleted profile | 404 Not Found | Passed |
| Restart server and check saved data | Data remains in database | Passed |

## Screenshots























<img width="1978" height="1516" alt="Снимок экрана 2027-01-01 194110" src="https://github.com/user-attachments/assets/e8f869e5-ff3b-42d8-aee3-bd269d02fafd" />















<img width="2046" height="1450" alt="Снимок экрана 2027-01-01 194116" src="https://github.com/user-attachments/assets/724afd41-7456-4c93-8536-59138b9a58f6" />






<img width="1086" height="1448" alt="Снимок экрана 2027-01-01 194317" src="https://github.com/user-attachments/assets/16f1e84a-c7ea-4974-b8ee-8f3418ec68cd" />








<img width="1284" height="1550" alt="Снимок экрана 2027-01-01 194334" src="https://github.com/user-attachments/assets/f54d36cd-248a-430b-80b1-08469acc1302" />







<img width="1214" height="1426" alt="Снимок экрана 2027-01-01 194352" src="https://github.com/user-attachments/assets/bdb9cea6-ff0a-47d5-9edb-5e291b8e8ac7" />







<img width="1248" height="1458" alt="Снимок экрана 2027-01-01 194827" src="https://github.com/user-attachments/assets/79a0ebd9-7012-4f43-9e49-58c318ee20d8" />








<img width="1232" height="1508" alt="Снимок экрана 2027-01-01 194857" src="https://github.com/user-attachments/assets/ddd0f208-ce94-47f5-977f-043ffc250244" />


## Reflection

In this assignment, I learned how to connect an Express.js application to a PostgreSQL database.

I learned how to use SQL queries, create API endpoints and organize code using the MVC structure.

I also learned how to validate user input and handle errors.

One problem was the PostgreSQL password connection. I solved it by updating the database password and the `.env` file.

Another important result was data persistence. The profiles remained in the database after restarting the server.

This assignment helped me understand how a backend API works with a real database.

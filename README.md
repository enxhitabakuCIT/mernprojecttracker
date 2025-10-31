# MERN APP

A MERN stack application for tracking projects and expenses, featuring AI-powered expense categorization and budget alert emails.

https://mernapplication-fe.vercel.app/ 

## Tech Stack

**Client:** React, Bootstrap

**Server:** Node, Express, MongoDB, Resend, OpenAI

## Features

- User authentication (signup/login)
- Project management (create, list, view, update)
- Expense tracking (add, list, delete) linked to projects
- AI categorization of expenses using OpenAI
- Budget alerts via Resend when expenses exceed project budget
- Responsive UI with Bootstrap styling
- RESTful API with consistent error handling and response format
- MongoDB Atlas integration for cloud database storage

## Getting Started

This project follows the Selego [Style Guide](https://github.com/selego/whitepaper/blob/main/README.md) for consistent architecture, naming conventions, and best practices.

1. Clone the [repository](https://github.com/enxhitabakuCIT/mernapplication).
2. Run `npm run install` to install all dependencies.
3. Set up your `.env` file in the `server/` directory with required environment variables.
4. Start the application with `npm run dev`.
5. Access the web app at `http://localhost:3000`.

### Environment Variables

Create a `.env` file in the `server/` directory with the following variables:
- PORT=4000
- MONGODB_URI=<PING_ME_FOR_THE_KEY>
- JWT_SECRET=<PING_ME_FOR_THE_KEY>
- OPENAI_API_KEY=<PING_ME_FOR_THE_KEY>
- RESEND_API_KEY=<PING_ME_FOR_THE_KEY>
- RESEND_FROM_EMAIL=alerts@buxbudget.com
- APP_URL=http://localhost:3000

### Scripts

Run these scripts from the project root directory:

- `npm run install`: Installs dependencies for both server and client.
- `npm run dev`: Starts both server and client in development mode.
- `npm run build`: Builds the client for production.
- `npm run start`: Starts both server and client in production mode.

Individual scripts are also available:
- `npm run install:server` / `npm run install:client`
- `npm run dev:server` / `npm run dev:client`
- `npm run start:server` / `npm run start:client`

## API Reference

### Authentication Endpoints

#### Sign Up

```http request
POST /api/auth/signup
```
| Body Parameter | Type     | Description                |
|:---------------| :------- |:---------------------------|
| `name`         | `string` | **Required**. Project name |
| `email`        | `number` | **Required**. Valid email  |
| `password`     | `string` | **Required**. Default: "USD"   |

#### Log In

```http request
POST /api/auth/login
```
| Body Parameter | Type     | Description                |
|:---------------| :------- |:---------------------------|
| `email`        | `number` | **Required**. Valid email  |
| `password`     | `string` | **Required**. Default: "USD"   |

### Projects Endpoints

#### Create Project

```http request
POST /api/projects
```
| Body Parameter | Type     | Description                          |
|:---------------| :------- |:-------------------------------------|
| `name`         | `string` | **Required**. Project name           |
| `budget`       | `number` | **Required**. Positive budget amount |
| `currency`     | `string` | Optional. Default: "USD"             |
| `ownerEmail`   | `string` | **Required**. Valid email            |

#### Retrieve All Projects

```http request
POST /api/projects/search
```
No "body" parameters required. Returns all projects owned by authenticated user

#### Get Project by ID

```http request
GET /api/projects/${id}
```
| Parameter | Type     | Description              |
|:----------| :------- |:-------------------------|
| `id`      | `string` | **Required**. Project id |


#### Delete project

```http request
DELETE /api/projects/${id}
```
| Parameter | Type     | Description              |
|:----------| :------- |:-------------------------|
| `id`      | `string` | **Required**. Project id |


### Expenses Endpoints

#### Add Expense

```http request
POST /api/projects/${projectId}/expenses
```
| Parameter           | Type     | Description                           |
|:--------------------| :------- |:--------------------------------------|
| `projectId`         | `string` | **Required**. ID of parent project    |
| `title`  (body)     | `number` | **Required**.                         |
| `amount` (body)     | `string` | **Required**. Positive expense amount |

> **Category is auto-assigned via OpenAI**. If total expenses exceed project budget, a Resend alert is triggered.

#### Get expenses by project

```http request
GET /api/projects/${projectId}/expenses
```
| Parameter           | Type     | Description                           |
|:--------------------| :------- |:--------------------------------------|
| `projectId`         | `string` | **Required**. ID of parent project    |

#### Delete expenses by project

```http request
DELETE /api/expenses/${id}
```
| Parameter | Type     | Description             |
|:----------| :------- |:------------------------|
| `id`      | `string` | **Required**. Expense ID |

### Mail Notification Endpoints

#### Send Over Budget Mail

```http request
POST /projects/notification
```
| Body Parameter  | Type     | Description   |
|:----------------| :------- |:--------------|
| `toEmail`       | `string` | **Required**. |
| `projectName`   | `number` | **Required**. |
| `totalExpenses` | `string` | **Required**. |
| `budget`        | `string` | **Required**. |
| `currency`      | `string` | Optional      |


## Author
- [Enxhi Tabaku](https://www.linkedin.com/in/enxhi-tabaku/)
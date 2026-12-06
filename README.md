# 🎉 EventHive – Event & Ticket Booking Platform

**EventHive** is a backend-powered event and ticket booking platform built with Node.js, TypeScript, Express.js, and PostgreSQL. It allows users to discover and search events, book tickets, manage reservations, and organize their own events through a secure role-based system.

The project follows a modular, layered architecture to keep the codebase maintainable, scalable, and organized.

---

## 🔗 Project Links

| Resource | Link |
|---|---|
| GitHub Repository | [GitHub Repository URL](https://github.com/MMunim90/EventHive) |
| Live API | [Deployment URL](https://event-hive-blush.vercel.app/) |
| API Documentation | [API Documentation URL](https://github.com/MMunim90/EventHive) |
| Technical Interview Video | [Video Link](https://drive.google.com/drive/folders/1cmjVZiITLZSwgdVHB2HtoS5YGA-q977z) |

---

## ✨ Key Features

### 🔐 Authentication & Authorization
- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Role-based access control (RBAC).
- Two user roles: `attendee` and `organizer`.
- Protected routes with authentication middleware.

### 🎪 Event Management
- Create events as an organizer.
- Retrieve all publicly available events.
- Search events by title or description.
- View detailed event information.
- Update events with partial updates.
- Delete events with booking validation.
- Automatic available-seat initialization.

### 🎟️ Ticket Booking System
- Book tickets for upcoming events.
- Automatic ticket price calculation.
- Real-time available-seat management.
- Prevent booking when seats are insufficient.
- Prevent organizers from booking their own events.
- View personal booking history.
- Cancel existing bookings.
- Automatically restore available seats after cancellation.

### 🛡️ Data Integrity & Security
- Parameterized SQL queries to prevent SQL injection.
- Database-level constraints.
- Foreign key relationships.
- Centralized error handling.
- Custom application error handling.
- Resource ownership verification.
- Input validation and proper HTTP status codes.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| TypeScript | Type safety and maintainability |
| Express.js 5 | Backend framework |
| PostgreSQL | Relational database |
| pg | PostgreSQL connection and queries |
| bcrypt | Password hashing |
| JSON Web Token | Authentication |
| Zod | Input validation |
| dotenv | Environment configuration |

---

## 🏗️ Project Architecture

EventHive follows a modular, layered architecture.

```text
src/
├── app.ts
├── server.ts
│
├── config/
│   ├── db.ts
│   └── env.ts
│
├── middleware/
│   ├── auth.middleware.ts
│   └── error.middleware.ts
│
├── utils/
│
└── modules/
    ├── auth/
    │   ├── auth.route.ts
    │   ├── auth.controller.ts
    │   ├── auth.service.ts
    |   ├── auth.interface.ts
    │   └── auth.repository.ts
    │
    ├── event/
    │   ├── event.route.ts
    │   ├── event.controller.ts
    │   ├── event.service.ts
    |   ├── event.interface.ts
    │   └── event.repository.ts
    │
    └── booking/
        ├── booking.route.ts
        ├── booking.controller.ts
        ├── booking.service.ts
        ├── booking.interface.ts
        └── booking.repository.ts
```

**Request flow:**

```text
Client Request
      |
      v
    Routes
      |
      v
  Middleware
      |
      v
  Controller
      |
      v
   Service
      |
      v
  Repository
      |
      v
  PostgreSQL
      |
      v
   Response
```

---

## 👥 User Roles

EventHive supports two user roles with different permissions.

| Feature | Attendee | Organizer |
|---|:---:|:---:|
| Register & Login | ✅ | ✅ |
| Browse Events | ✅ | ✅ |
| Search Events | ✅ | ✅ |
| Book Tickets | ✅ | ✅ |
| View Own Bookings | ✅ | ✅ |
| Cancel Own Bookings | ✅ | ✅ |
| Create Events | ❌ | ✅ |
| Update Own Events | ❌ | ✅ |
| Delete Own Events | ❌ | ✅ |
| Book Own Events | ❌ | ❌ |

---

## 🗄️ Database Schema

EventHive uses PostgreSQL with three main relational tables.

### 1. Users

| Column | Description |
|---|---|
| id | Primary key |
| name | User's full name |
| email | Unique email address |
| password | Hashed password |
| role | attendee / organizer |
| created_at | Account creation timestamp |
| updated_at | Last update timestamp |

### 2. Events

| Column | Description |
|---|---|
| id | Primary key |
| title | Event title |
| description | Event description |
| category | Event category |
| date | Event date and time |
| location | Event location |
| total_seats | Maximum seat capacity |
| available_seats | Currently available seats |
| price | Price per ticket |
| organizer_id | Foreign key referencing users |
| created_at | Creation timestamp |
| updated_at | Last update timestamp |

### 3. Bookings

| Column | Description |
|---|---|
| id | Primary key |
| event_id | Foreign key referencing events |
| attendee_id | Foreign key referencing users |
| tickets_booked | Number of reserved tickets |
| total_price | Automatically calculated booking price |
| status | confirmed / cancelled |
| created_at | Booking creation timestamp |
| updated_at | Last update timestamp |

**Database Relationships:**

- One user can organize multiple events.
- One event belongs to one organizer.
- One user can create multiple bookings.
- One event can have multiple bookings.

---

## ⚙️ Installation & Setup

### Prerequisites

Make sure you have installed:

- Node.js (22.x or 24.x LTS)
- npm
- PostgreSQL
- Git

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project

```bash
cd EventHive
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

```env
PORT=8000

DATABASE_URL=your_postgresql_connection_string

JWT_SECRET=your_jwt_secret_key

JWT_EXPIRES_IN=7d
```

You can use the following `.env.example` template:

```env
PORT=8000
DATABASE_URL=
JWT_SECRET=
JWT_EXPIRES_IN=7d
```

### 5. Run the Development Server

```bash
npm run dev
```

### 6. Build for Production

```bash
npm run build
```

### 7. Start Production Server

```bash
npm start
```

---

## 🌐 API Documentation

**Base URL:**

```text
http://localhost:8000/api/v1
```

### 🔐 Authentication Endpoints

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/auth/signup` | Public | Register a new user |
| POST | `/auth/login` | Public | Authenticate a user |

### 🎪 Event Endpoints

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/events` | Organizer | Create a new event |
| GET | `/events` | Public | Retrieve all events |
| GET | `/events?search=TypeScript` | Public | Search events |
| GET | `/events/:id` | Public | Retrieve a single event |
| PATCH | `/events/:id` | Organizer (Owner) | Update an event |
| DELETE | `/events/:id` | Organizer (Owner) | Delete an event |

### 🎟️ Booking Endpoints

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/bookings` | Authenticated | Book event tickets |
| GET | `/bookings` | Authenticated | Retrieve personal bookings |
| PATCH | `/bookings/:id/cancel` | Authenticated (Owner) | Cancel a booking |

---

## 📌 API Usage Examples

### 1. User Registration

**POST** `/api/v1/auth/signup`

```json
{
  "name": "Sarah Connor",
  "email": "sarah@eventhive.com",
  "password": "securePassword123",
  "role": "organizer"
}
```

### 2. User Login

**POST** `/api/v1/auth/login`

```json
{
  "email": "sarah@eventhive.com",
  "password": "securePassword123"
}
```

### 3. Create Event

**POST** `/api/v1/events`

Authorization:

```text
Bearer YOUR_JWT_TOKEN
```

Request body:

```json
{
  "title": "TypeScript Advanced Architecture",
  "description": "Deep dive into enterprise TS patterns and modular design.",
  "category": "tech",
  "date": "2026-12-10T10:00:00.000Z",
  "location": "Dhaka Tech Hub",
  "total_seats": 50,
  "price": 1500.00
}
```

### 4. Search Events

**GET** `/api/v1/events?search=TypeScript`

Supports case-insensitive partial matching against event titles and descriptions.

### 5. Book Event Tickets

**POST** `/api/v1/bookings`

```json
{
  "event_id": 1,
  "tickets_booked": 2
}
```

The system automatically calculates the total booking price and updates the available seat count.

---

## 🔒 Security & Business Rules

- Passwords are stored as bcrypt hashes.
- JWT tokens are used for protected endpoints.
- Authentication and authorization are handled through middleware.
- Organizers cannot book their own events.
- Users cannot modify or cancel resources owned by other users.
- Event deletion is prohibited when confirmed bookings exist.
- Cancelled bookings restore the event's available seats.
- Event seat capacity cannot be reduced below the number of confirmed tickets already sold.
- All database operations use parameterized queries.
- Sensitive user information is excluded from API responses.

---

## 📡 API Response Format

### Success Response

```json
{
  "success": true,
  "message": "Events retrieved successfully",
  "data": []
}
```

### Error Response

```json
{
  "success": false,
  "message": "Validation Error",
  "errors": [
    {
      "field": "tickets_booked",
      "message": "Must be at least 1"
    }
  ]
}
```

### HTTP Status Codes

| Status | Description |
|---|---|
| 200 | Successful request |
| 201 | Resource created |
| 400 | Invalid input or business rule violation |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Resource not found |
| 409 | Conflict |
| 500 | Internal server error |

---

## 🚀 Deployment

The backend is intended to be deployed using a cloud hosting provider, with PostgreSQL hosted separately.

| Service | Provider | Link |
|---|---|---|
| Backend Hosting | Vercel | [Deployment URL](https://event-hive-blush.vercel.app/) |
| Database Hosting | NeonDB |  |

---

## 🎥 Technical Interview

This project includes a technical interview video covering selected backend development concepts.

**Video Link:** [Google Drive Link](https://drive.google.com/drive/folders/1cmjVZiITLZSwgdVHB2HtoS5YGA-q977z)

---

## 👨‍💻 Author

**MD. Shahan Al Munim**

- GitHub: [GitHub Profile](https://github.com/MMunim90)
- LinkedIn: [LinkedIn Profile](https://www.linkedin.com/in/m-munim/)
- Portfolio: [Portfolio URL](https://mmunim.netlify.app/)

---

<p align="center">
  <b>Built with ❤️ by MMunim</b>
</p>
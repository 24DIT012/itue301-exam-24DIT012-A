# SwiftParcel – Courier Booking & Tracking System

## Project Overview
SwiftParcel is a courier booking and tracking system developed using the MERN stack (MongoDB, Express.js, React.js and Node.js).

The application allows customers to register, log in, book parcels, calculate delivery charges, track parcel status and cancel eligible bookings. Agents can view all parcels, update delivery status and manage delivery hubs.

## Technologies Used
- **Frontend:** React.js, Vite, React Router
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Authentication:** JWT and bcrypt
- **Caching:** node-cache
- **Asynchronous Events:** Node.js EventEmitter

## Main Features

### Customer
- Register and log in securely.
- View available delivery hubs.
- Book standard and express parcels.
- Calculate delivery charges dynamically.
- View personal parcel bookings.
- Cancel parcels while their status is `booked`.

### Agent
- View all parcel bookings.
- Update parcel delivery status.
- Activate or deactivate delivery hubs.

### Backend
- JWT-based authentication.
- Role-based authorization.
- Request logging middleware.
- Parcel validation middleware.
- Centralized error handling.
- Hub caching with a 60-second TTL.
- Cache invalidation after hub updates.
- Asynchronous notifications using EventEmitter.

## Delivery Charge Calculation

Base charge = ₹50  
Charge per kg = ₹20

Standard delivery:

`₹50 + (₹20 × weight in kg)`

Express delivery:

`(₹50 + ₹20 × weight in kg) × 1.5`

The final amount is rounded to the nearest rupee.

Example: For a 2 kg express parcel:

`(50 + 20 × 2) × 1.5 = ₹135`

## Parcel Status Workflow

`booked → in-transit → out-for-delivery → delivered`

A parcel can be cancelled only while its status is `booked`.

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/24DIT012/itue301-exam-24DIT012-A.git
cd itue301-exam-24DIT012-A
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example` as a reference.

Configure MongoDB and JWT settings in `.env`.

Seed the delivery hubs:

```bash
npm run seed
```

Start the backend:

```bash
npm run dev
```

Backend runs on:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on the Vite URL shown in the terminal, usually:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/auth/register` | Register customer |
| POST | `/api/v1/auth/login` | Login |
| GET | `/api/v1/hubs` | Get delivery hubs |
| PATCH | `/api/v1/hubs/:id/toggle` | Toggle hub availability |
| POST | `/api/v1/parcels` | Book parcel |
| GET | `/api/v1/parcels/my` | Get customer's parcels |
| GET | `/api/v1/parcels` | Get all parcels (agent/admin) |
| PATCH | `/api/v1/parcels/:id/cancel` | Cancel parcel |
| PATCH | `/api/v1/parcels/:id/status` | Update parcel status (agent/admin) |

Protected endpoints require a JWT Bearer token.

## Caching
The hub API uses node-cache with a TTL of 60 seconds.

- `X-Cache: MISS` – Data fetched from MongoDB.
- `X-Cache: HIT` – Data served from cache.

The cache is invalidated whenever a hub's availability is updated.

## Asynchronous Notifications
Node.js EventEmitter is used to trigger asynchronous notifications after parcel booking and parcel status updates. Notifications are processed after a 2-second delay.

## Richardson Maturity Model
The API follows **Richardson Maturity Model Level 2** because it uses resource-based URLs, HTTP methods such as GET, POST and PATCH, and appropriate HTTP response status codes. It does not implement HATEOAS links, which are required for Level 3.

## Database Collections
- Customer
- Hub
- Parcel

## Security
- Passwords are hashed using bcrypt.
- JWT is used for authentication.
- Role-based access control protects agent operations.
- Environment variables are stored in `.env`, which must not be committed to GitHub.

## Author
Student Name: Daksh Chovatiya  
Roll Number: 24DIT012  
Course: ITUE301

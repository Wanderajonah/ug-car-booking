# Uganda Car Rental - MERN Stack Application

A complete car rental web application tailored for Uganda, featuring local currencies (UGX), popular car makes/models, Ugandan cities, and payment options (MTN Mobile Money, Airtel Money, bank cards).

## Features

- **Homepage** — Hero section, search bar, featured cars, navigation
- **Car listings** — Filter by make, model, type, price, transmission, location
- **Car detail pages** — Images, specs, pricing, booking CTA
- **Booking flow** — Date/time selection, pickup/dropoff locations, price calculation, payment method selection
- **User authentication** — Sign up, log in, profile, JWT-based
- **Admin dashboard** — Manage cars, bookings, users; view stats
- **Static pages** — Contact, About, Terms & Conditions, FAQs

## Tech Stack

- **Frontend:** React 18, React Router, Tailwind CSS, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Auth:** JWT (jsonwebtoken, bcryptjs)

## Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)
- npm or yarn

## Setup

### 1. Clone and install

```bash
cd "car booking "
npm install --prefix backend
npm install --prefix frontend
```

### 2. Backend configuration

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/uganda-car-rental
JWT_SECRET=your-secret-key-change-in-production
NODE_ENV=development
```

For email (booking confirmations), configure Ethereal or your SMTP:

```
EMAIL_HOST=smtp.ethereal.email
EMAIL_PORT=587
EMAIL_USER=your-email@ethereal.me
EMAIL_PASS=your-password
```

### 3. Seed the database

```bash
cd backend
npm run seed
```

This creates:
- **Admin:** admin@ugandacarrental.com / admin123
- **User:** john@example.com / user123
- 15 sample cars (Toyota, Nissan, Honda) with Uganda-relevant models

### 4. Run the application

**Terminal 1 – Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 – Frontend:**
```bash
cd frontend
npm run dev
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login |
| GET | /api/auth/me | Get current user (protected) |
| PUT | /api/auth/profile | Update profile (protected) |
| GET | /api/cars | List cars (with filters) |
| GET | /api/cars/filters | Get makes and types |
| GET | /api/cars/:id | Get car by ID |
| POST | /api/cars | Create car (admin) |
| PUT | /api/cars/:id | Update car (admin) |
| DELETE | /api/cars/:id | Delete car (admin) |
| GET | /api/bookings/calculate | Calculate price |
| POST | /api/bookings | Create booking (protected) |
| GET | /api/bookings/my | My bookings (protected) |
| GET | /api/bookings/:id | Get booking (protected) |
| PUT | /api/bookings/:id/cancel | Cancel booking (protected) |
| GET | /api/bookings/admin/all | All bookings (admin) |
| PUT | /api/bookings/admin/:id | Update booking status (admin) |
| GET | /api/admin/stats | Dashboard stats (admin) |
| GET | /api/admin/users | List users (admin) |

## Uganda-specific details

- **Currency:** UGX (Ugandan Shillings)
- **Locations:** Kampala, Entebbe, Jinja, Mbarara, Gulu, Fort Portal, Mbale, Entebbe Airport, Kampala City Centre
- **Payment:** MTN Mobile Money, Airtel Money, Visa/Mastercard, Cash on pickup
- **Car makes:** Toyota, Nissan, Honda (Land Cruiser, Hilux, Premio, Noah, etc.)

## Project structure

```
car booking /
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── seeds/
│   ├── utils/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
└── README.md
```

## License

MIT

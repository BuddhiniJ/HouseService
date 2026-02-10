# 🛠️ Service Booking Platform

A full-stack service booking platform that connects customers with service providers. Customers can browse services and make bookings, while providers can manage bookings and update service statuses through a dedicated dashboard.

---

## 🚀 Features

### 👤 Customer
- Browse available services
- View service details (price, category, description)
- Book a service by selecting date and time
- View booking status from dashboard

### 🧑‍🔧 Service Provider
- View incoming bookings
- See full booking details (customer, service, location)
- Update booking status (Pending → Confirmed → In Progress → Completed / Cancelled)
- Track booking timeline

### ⚙️ System
- Role-based access (Customer / Provider)
- Secure API communication
- Clean UI with responsive design
- RESTful backend architecture

---

## 🧩 Tech Stack

### Frontend
- React.js
- React Router
- Axios
- Bootstrap (UI)

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

---

## 🔐 Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

---
## 🛠️ Installation & Setup

1️⃣ Clone the repository

```
git clone https://github.com/USERNAME/REPO_NAME.git
cd service-booking-platform
```

2️⃣ Backend Setup
```
cd backend
npm install
npm run dev
```

Backend runs on:
```
http://localhost:5000
```

3️⃣ Frontend Setup
```
cd frontend
npm install
npm run dev
```

Frontend runs on:
```
http://localhost:5173
```

---

## 🧪 Testing

* API tested using Postman
* Frontend tested manually with real user flows


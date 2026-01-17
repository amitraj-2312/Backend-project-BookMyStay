# 🏨 BookMyStay – Hotel Booking Backend API

BookMyStay ek **hotel booking backend application** hai jo **Node.js, Express.js aur MongoDB** ka use karke banaya gaya hai.  
Is project me **authentication, role-based access, listings, bookings aur profiles** jaise features implement kiye gaye hain.

---

## 🚀 Features

- 🔐 User Authentication (Register / Login)
- 🔑 JWT based Authorization
- 👤 User & Host Roles
- 🏠 Host can add hotel listings
- 📋 Listings CRUD APIs
- 🧾 User Profile creation
- ❌ Duplicate email protection
- 🌐 RESTful API architecture

---

## 🛠 Tech Stack

- **Backend:** Node.js, Express.js  
- **Database:** MongoDB (Mongoose)
- 
- **Authentication:** JWT, bcryptjs
- 
- **Environment Variables:** dotenv
- 
- **Deployment:** Vercel
- 

---

## 📁 Project Structure


server/

│── models/
│ ├── user.js
│ ├── profile.js
│ └── listing.js
│
│── routes/

│ ├── auth.js
│ ├── profile.js
│ └── listings.js
│
│── middleware/

│ └── authMiddleware.js
│
│── config/

│ └── db.js
│
│── server.js
│── .env
│── package.json


🔐 Authentication APIs

Register User

POST /api/auth/register


Login User

POST /api/auth/login

🏠 Listings APIs

Add Listing (Only Host)

POST /api/listings

Authorization: Bearer <token>


Get All Listings

GET /api/listings


👤 Profile APIs

Get Profile

GET /api/profile

Authorization: Bearer <token>


🧪 Error Handling


400 – Bad Request


401 – Unauthorized


403 – Forbidden (Role based)


500 – Internal Server Error


🌍 Deployed Backend URL

https:https://bookmystayhotel.vercel.app/


📌 Future Enhancements


💳 Payment Integration


📅 Booking availability system



⭐ Reviews & Ratings



🛡 Admin Panel


🖼 Image upload with Cloudinary

# Nexus Vault - E-Commerce Platform

A Full Stack Electronics E-Commerce Platform built with the MERN stack (MongoDB, Express.js, React, Node.js).

## Features
- **User Authentication**: JWT-based login/register with secure HTTP-only cookies.
- **Product Management**: Search, filter, sort, and view products. Admin panel included.
- **Cart & Checkout**: Full shopping cart flow with local storage persistence and Razorpay payment integration.
- **User Dashboard**: Profile management and order history.
- **Admin Dashboard**: Manage users, products, and orders, along with overview statistics.
- **Modern UI**: Amazon-style clean, responsive layout built with Tailwind CSS. Includes Dark Mode, loading skeletons, and toast notifications.

## Technologies Used
- **Frontend**: React.js (Vite), Tailwind CSS, Redux Toolkit, React Router, Axios, React Toastify.
- **Backend**: Node.js, Express.js, MongoDB (Mongoose).
- **Security & Utilities**: bcryptjs, jsonwebtoken, helmet, cors, express-rate-limit.
- **Cloud/External APIs**: Cloudinary (Image Uploads), Razorpay (Payments).

## Installation Steps

1. **Clone the repository** (if applicable) and navigate to the project directory:
   ```bash
   cd "NexusVault E-Commerce Platform for Electronics"
   ```

2. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   ```

3. **Backend Setup**
   ```bash
   cd backend
   npm install
   ```

4. **Environment Variables Config**
   Create a `.env` file in the `backend` folder and add:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/nexusvault
   JWT_SECRET=your_jwt_secret_key_here
   CLOUDINARY_CLOUD_NAME=your_cloudinary_name
   CLOUDINARY_API_KEY=your_cloudinary_key
   CLOUDINARY_API_SECRET=your_cloudinary_secret
   RAZORPAY_KEY_ID=your_razorpay_key_id
   RAZORPAY_KEY_SECRET=your_razorpay_secret
   ```

5. **Seed the Database** (Optional but recommended)
   ```bash
   cd backend
   node seeder.js
   ```

   **Test Users Created:**
   - Admin: `admin@nexusvault.com` | `password_123`
   - User: `user@nexusvault.com` | `password_123`

## Run Commands

To run the application locally, start both the frontend and backend servers.

**Run Backend:**
```bash
cd backend
npm run dev
```

**Run Frontend:**
```bash
cd frontend
npm run dev
```
Access the application at `http://localhost:5173`.

## Deployment Guide

### Backend Deployment (Render / Heroku)
1. Push the backend code to a GitHub repository.
2. Link the repository to Render/Heroku and configure a Web Service.
3. Add the exact environment variables from your `.env` file to the platform's Environment settings.
4. Replace the hardcoded `http://localhost:5173` CORS origin in `server.js` with your production frontend URL.
5. Deploy.

### Frontend Deployment (Vercel / Netlify)
1. Change the `baseURL` in `frontend/src/services/api.js` to point to your new live backend URL.
2. Link the frontend code to Vercel or Netlify.
3. Configure the build command as `npm run build` and output directory as `dist`.
4. Deploy the frontend.

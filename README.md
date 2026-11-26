# ChopBelleful 

A full-stack food ordering application built with the MERN stack.

## Tech Stack
* **Frontend:** React, Vite, Tailwind CSS, React Router, Context API
* **Backend:** Node.js, Express.js, MongoDB (Mongoose)
* **Authentication:** JWT (JSON Web Tokens) & Bcrypt
* **Third-Party APIs:** Cloudinary (Image Hosting), Mailtrap (Email Notifications)

## Features
* **Customer:** Browse menu, search, filter by category, add to cart, mock payment checkout, and track order status.
* **Admin:** Separate secure login, add new food items (with image upload), and manage/update customer order statuses.

## How to Run Locally
1. Clone the repo.
2. Create a `.env` file in the `backend` folder with your MongoDB, Cloudinary, and Mailtrap keys.
3. Run `npm install` in both `frontend` and `backend` folders.
4. Run `npm run dev` in both folders.
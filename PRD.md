# ChopBelleful: Product Requirement Document (PRD)

## 1. Project Overview
**ChopBelleful** is a full-stack MERN (MongoDB, Express, React, Node.js) food ordering application. It serves two distinct user groups: Customers who want to order food, and Restaurant Admins who manage the menu and fulfill orders.

## 2. Tech Stack
* **Frontend:** React.js, Vite, Tailwind CSS, React Router, Context API
* **Backend:** Node.js, Express.js
* **Database:** MongoDB (via Mongoose)
* **Authentication:** JSON Web Tokens (JWT) & Bcrypt (for password hashing)
* **Third-Party APIs:** Cloudinary (for image storage), Mailtrap/Nodemailer (for email notifications)

---

## 3. Functional Requirements (Features)

### 3.1. Authentication & User Management
* **[Implemented]** Customers can register with Name, Email, Password, Phone, and Delivery Address.
* **[Implemented]** Passwords are securely hashed using Bcrypt before saving to the database.
* **[Implemented]** Customers and Admins have separate login endpoints and database models for security.
* **[Implemented]** Automated Welcome Email sent to customers upon successful registration via Mailtrap.
* **[Implemented]** Forgot Password functionality via email reset link.
* **[Implemented]** Password complexity validation (e.g., requiring 1 number and 1 special character).

### 3.2. Customer Experience
* **[Implemented]** View all available food items loaded from the database.
* **[Implemented]** Filter food by categories (Food, Swallow, Snacks, Drinks, Desserts, Combos).
* **[Implemented]** Search bar to find specific food items by name.
* **[Implemented]** Add items to Cart, adjust quantities (+/-), and remove items.
* **[Implemented]** Checkout process with a simulated "Mock Payment" gateway modal.
* **[Implemented]** View "My Orders" page to track order status.
* **[Implemented]** Cart badge in the Navbar updates dynamically without refreshing the page.

### 3.3. Admin Dashboard
* **[Implemented]** Separate, secure login portal for Admins (`/admin/login`).
* **[Implemented]** Add new food items to the menu with images (uploaded to Cloudinary).
* **[Implemented]** View all customer orders.
* **[Implemented]** Update order statuses (Pending -> Out for Delivery -> Delivered).
* **[Implemented]** Edit existing food items (change price, description, or image).
* **[Implemented]** Delete food items from the menu.

---

## 4. System & Business Logic Requirements
* **[Implemented]** When an Admin marks an order as "Delivered", the system automatically clears the specific customer's cart in the database.
* **[Implemented]** Automated email sent to the customer when the Admin changes their order status to "Delivered".
* **[Implemented]** Role-based access control (RBAC) via Middleware. Customers cannot access Admin routes, and vice versa.
* **[Implemented]** Images are stored externally on Cloudinary to keep the MongoDB database lightweight.

---

## 5. Success Metrics (How to grade this project)
* Can a customer successfully find food, pay, and track an order?
* Does the cart update instantly across the app?
* Can an Admin securely log in, add a new food item with an image, and view incoming orders?
* Are passwords encrypted in the database?
* Do automated emails send successfully?
# Savora | Restaurant Management System

A full-stack web-based Restaurant Management System developed as part of the Full Stack Web Development course.

The application helps restaurant administrators and staff manage food categories, menu items, restaurant tables, customer orders, billing, payments, and restaurant operations. Customers can browse available food items, manage their shopping cart, place orders, and track their order status. 

## Project Overview

The system follows a REST API architecture.

- Backend: Django and Django REST Framework
- Frontend: React.js
- Database: PostgreSQL
- API integration: Redux Toolkit Query
- Authentication: JWT (JSON Web Token)

The application implements role-based access control to separate customer, staff, and administrator operations.

## Technology Stack

### Backend

- Python 3.12
- Django
- Django REST Framework
- PostgreSQL
- Django REST Framework Simple JWT
- Django Filter
- drf-spectacular
- Pillow

### Frontend

- React.js
- Vite
- JavaScript
- React Router DOM
- Tailwind CSS
- Redux Toolkit
- RTK Query
- Lucide React

### Development Tools

- Git
- GitHub
- Visual Studio Code
- PostgreSQL
- pgAdmin
- Postman

## Main Features

### 1. Authentication and Authorization

- Customer registration.
- User login and logout.
- JWT access and refresh tokens.
- Password hashing.
- Role-based access control.
- Protected frontend routes.
- Protected backend API endpoints.

### 2. Food Category Management

Administrators can:

- Create food categories.
- View categories.
- Update category information.
- Delete categories.
- Activate or deactivate categories.

### 3. Food and Menu Management

Administrators can:

- Add food items.
- Update food information.
- Delete food items.
- Upload food images.
- Assign food items to categories.
- Set food prices.
- Manage food availability.

Customers can browse available food items and view their details and prices.

### 4. Restaurant Table Management

Administrators and authorized staff can:

- Add restaurant tables.
- View tables.
- Update table information.
- Delete tables.
- Manage table availability.

Table statuses:

- Available
- Reserved
- Occupied

Customers can view available tables during dine-in checkout.

### 5. Shopping Cart

Customers can:

- Add food items to their cart.
- View cart items.
- Increase or decrease quantities.
- Remove cart items.
- View calculated subtotals.

Cart totals and food prices are validated and calculated by the backend.

### 6. Order Management

Customers can:

- Place orders.
- View their own order history.
- View order details.
- Track order status.

Administrators and authorized staff can:

- View customer orders.
- Update order statuses.
- Monitor restaurant orders.

Order types:

- Dine In
- Takeaway
- Delivery

Order statuses:

- Pending
- Confirmed
- Preparing
- Ready
- Completed
- Cancelled

Food prices are stored in order items at the time of purchase.

### 7. Billing and Payment Management

The billing module provides:

- Automatic bill generation after order placement.
- Order subtotal and total.
- Discount and tax fields.
- Payment method selection when recording payment.
- Payment status tracking.
- Payment date tracking.

Supported payment methods:

- Cash
- Card
- Mobile Banking

Payment statuses:

- Pending
- Paid

The project uses a simulated payment process. No real payment gateway integration is required.

### 8. Dashboard and Reports

The administrator dashboard displays:

- Total food items.
- Total categories.
- Total customers.
- Total orders.
- Today's orders.
- Today's sales.
- Overall sales.
- Recent orders.

The sales report provides daily sales information for a recent 30-day period.

Cancelled orders are excluded from sales calculations.

## User Roles

### Admin / Restaurant Manager

- Manage food categories.
- Manage menu items.
- Manage restaurant tables.
- View customer orders.
- Update order statuses.
- Manage billing and payments.
- View dashboard statistics and sales reports.
- View and search customer accounts.
- Update customer contact information.
- Deactivate and reactivate customer accounts.

### Staff

- View restaurant tables.
- Manage table information.
- View incoming orders.
- Update order preparation statuses.
- Mark orders as ready or completed.

Staff permissions are restricted according to the backend permission rules.

### Customer

- Register and log in.
- Browse available food items.
- View food details and prices.
- Add items to the shopping cart.
- Update cart quantities.
- Place orders.
- Select dine-in, takeaway, or delivery.
- View personal order history.
- Track order status.
- View personal bills.

## Project Structure

```text
restaurant-management-system/
│
├── backend/
│   ├── apps/
│   │   ├── accounts/
│   │   ├── categories/
│   │   ├── menu/
│   │   ├── tables/
│   │   ├── cart/
│   │   ├── orders/
│   │   ├── billing/
│   │   └── dashboard/
│   │
│   ├── config/
│   ├── media/
│   ├── manage.py
│   ├── requirements.txt
│   └── .env.example
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── features/
│   │   ├── pages/
│   │   ├── services/
│   │   └── ...
│   ├── package.json
│   ├── vite.config.js
│   └── .env.example
│
├── .gitignore
└── README.md
```

## Installation and Setup

Follow these instructions to run the application locally.

### Prerequisites

Install the following:

- Python 3.12
- Node.js and npm
- PostgreSQL
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/malihamohit1100/Restaurant-Management-System.git

cd Restaurant-Management-System
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a Python virtual environment:

```bash
python -m venv .venv
```

Activate the virtual environment using Git Bash:

```bash
source .venv/Scripts/activate
```

Install the dependencies:

```bash
pip install -r requirements.txt
```

Create the environment file:

```bash
cp .env.example .env
```

### 3. Configure Backend Environment Variables

Open `backend/.env` and configure your PostgreSQL credentials.

```env
SECRET_KEY=your_django_secret_key
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1

DB_NAME=restaurant_db
DB_USER=postgres
DB_PASSWORD=your_postgresql_password
DB_HOST=localhost
DB_PORT=5432

CORS_ALLOWED_ORIGINS=http://localhost:5173
```

Create a PostgreSQL database named `restaurant_db`, or use another database name and update the environment file accordingly.

**Important:** Do not commit your actual `.env` file or expose database credentials.

### 4. Run Backend Migrations

Make sure PostgreSQL is running.

Run:

```bash
python manage.py migrate
```

Create an administrator account:

```bash
python manage.py createsuperuser
```

Start the Django development server:

```bash
python manage.py runserver
```

Backend API:

```text
http://127.0.0.1:8000/api/
```

Django Administration:

```text
http://127.0.0.1:8000/admin/
```

API Documentation:

```text
http://127.0.0.1:8000/api/docs/
```

### 5. Frontend Setup

Open another terminal.

Navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create the frontend environment file:

```bash
cp .env.example .env
```

Configure `frontend/.env`:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000/api/
```

Start the React development server:

```bash
npm run dev
```

Open the application:

```text
http://localhost:5173
```

## API Endpoints

The backend provides the following REST API routes:

| Module | Endpoint |
|---|---|
| Authentication | `/api/auth/` |
| Customer registration | `/api/auth/register/` |
| Login | `/api/auth/login/` |
| Logout | `/api/auth/logout/` |
| Current user | `/api/auth/me/` |
| Token refresh | `/api/auth/token/refresh/` |
| Categories | `/api/categories/` |
| Food menu | `/api/menu/` |
| Restaurant tables | `/api/tables/` |
| Shopping cart | `/api/cart/` |
| Orders | `/api/orders/` |
| Place order | `/api/orders/place/` |
| Available tables | `/api/orders/available-tables/` |
| Billing | `/api/billing/` |
| Dashboard | `/api/dashboard/` |
| Sales report | `/api/dashboard/sales/` |
| API schema | `/api/schema/` |
| API documentation | `/api/docs/` |

For detailed request parameters, response formats, and API operations, visit the Swagger documentation.

## Database Models

The application uses relational database models for:

- User
- Category
- FoodItem
- RestaurantTable
- Cart
- CartItem
- Order
- OrderItem
- Bill

The models use appropriate foreign-key and one-to-one relationships to maintain data consistency.

## Business Rules

The application implements the following business rules:

1. Only authenticated customers can place orders.
2. Only administrators can manage food categories and menu items.
3. Customers cannot order unavailable food items.
4. Customers can only view their own orders.
5. Administrators can view all orders.
6. Order totals are calculated on the backend.
7. Food prices are stored in order items at the time of purchase.
8. Order quantities must be greater than zero.
9. Customers cannot change order statuses.
10. Cancelled orders are excluded from sales calculations.

## Production Build

To generate an optimized frontend build:

```bash
cd frontend

npm run build
```

The production build is generated in:

```text
frontend/dist/
```

## Deployment

The intended free-tier deployment architecture is:

| Component | Hosting service |
|---|---|
| React frontend | Vercel |
| Django REST API | Render |
| PostgreSQL database | Neon |

Deployment requires separate production environment variables and hosting configuration.

The project should not be considered production-deployed until the frontend, backend, and database have been successfully configured and verified.

Free hosting services may have usage limits, temporary filesystem storage, and service availability restrictions.

## Security

- Passwords are hashed using Django authentication.
- JWT authentication is used for API access.
- Backend permissions restrict protected operations.
- Environment variables store sensitive configuration.
- `.env` files are excluded from Git.
- Backend validation is used for important business operations.
- Frontend route protection complements, but does not replace, backend permissions.

## Screenshots

The following screenshots demonstrate the main customer and administrator interfaces.

### Customer Interface

**Home Page**

![Home Page](docs/screenshots/01-home.png)

**Food Menu**

![Customer Food Menu](docs/screenshots/02-customer-menu.png)

**Shopping Cart and Checkout**

![Shopping Cart](docs/screenshots/03-shopping-cart.png)

**Customer Orders**

![Customer Orders](docs/screenshots/04-customer-orders.png)

### Admin Interface

**Admin Dashboard**

![Admin Dashboard](docs/screenshots/05-admin-dashboard.png)

**Order Management**

![Admin Order Management](docs/screenshots/06-admin-orders.png)

**Completed Order**

![Completed Order](docs/screenshots/07-order-completed.png)

**Billing and Payments**

![Paid Bill](docs/screenshots/08-billing-paid.png)

**Sales Report**

![Sales Report](docs/screenshots/09-sales-report.png)

**Customer Management**

![Admin Customer Management](docs/screenshots/10-admin-customers.png)

**Food Details**

![Customer Food Details](docs/screenshots/11-food-details.png)

## Project Demonstration

A short demonstration video of the Restaurant Management System is available below.

**Demonstration video:** [Watch the project demonstration](https://drive.google.com/file/d/11BZXRjdM0HiSxS20vHDmdWxmsCDV27SX/view?usp=sharing)

The demonstration covers:

1. Customer login and food menu browsing.
2. Adding food items to the shopping cart.
3. Placing a customer order.
4. Viewing order history and status.
5. Admin dashboard and order management.
6. Updating order status.
7. Recording a payment.
8. Viewing the sales report.

## Repository

GitHub:

https://github.com/malihamohit1100/Restaurant-Management-System

## License
This project was developed for educational purposes.
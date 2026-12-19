# Shop – E-commerce Platform

A full-stack E-commerce application developed as a Proof of Concept (POC) using **Spring Boot, Angular, and MySQL**.

The application demonstrates the core functionalities of an online shopping platform, including product management, categories, shopping cart, address management, checkout, order processing, user management, and authentication.

## Technologies Used

### Backend
- Java 21
- Spring Boot
- Spring Data JPA
- Spring Security
- Hibernate
- MySQL
- Maven

### Frontend
- Angular 14
- TypeScript
- HTML
- CSS
- RxJS

### Tools
- Git & GitHub
- Postman
- IntelliJ IDEA
- Visual Studio Code

## Project Structure

```text
E-commerce-Platform/
│
├── shop/                      # Spring Boot Backend
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/shop/
│   │       │       ├── config/
│   │       │       ├── controller/
│   │       │       ├── dto/
│   │       │       ├── entity/
│   │       │       ├── enums/
│   │       │       ├── exception/
│   │       │       ├── repository/
│   │       │       └── service/
│   │       └── resources/
│   └── pom.xml
│
└── shop-frontend/             # Angular Frontend
    ├── src/
    │   └── app/
    │       ├── components/
    │       ├── models/
    │       ├── services/
    │       ├── app-routing.module.ts
    │       └── app.module.ts
    └── package.json
```

## Implemented Features

### 1. Product Management
- Create, read, and update products.
- Activate and deactivate products.
- Display active products to customers.
- Product management dashboard.
- Pagination support.
- Product categories and image URLs.

### 2. Category Management
- Create categories.
- Retrieve categories.
- Update categories.
- Associate products with categories.

### 3. Shopping Cart
- Add products to cart.
- Update product quantities.
- Remove cart items.
- Clear shopping cart.
- Calculate subtotals and cart total.

### 4. Address Management
- Create customer addresses.
- Retrieve addresses.
- Update addresses.
- Delete addresses.

### 5. Order Management
- Checkout functionality.
- Order creation.
- Order items management.
- Stock validation.
- Automatic stock deduction.
- Order details retrieval.
- Automatic cart clearing after successful checkout.

### 6. User Management
- Create users.
- Retrieve users.
- Update users.
- Display users.
- Duplicate email and phone validation.

### 7. Security
- Spring Security integration.
- HTTP Basic Authentication.
- In-Memory Authentication.
- BCrypt Password Encoding.
- Role-Based Authorization.
- ADMIN and CUSTOMER roles.
- Angular Login Page.
- Angular HTTP Interceptor.

## Security Roles

| Feature | ADMIN | CUSTOMER |
|---|:---:|:---:|
| View Products | Yes | Yes |
| Manage Products | Yes | No |
| View Categories | Yes | Yes |
| Manage Categories | Yes | No |
| Product Management | Yes | No |
| Shopping Cart | Yes | Yes |
| Address Management | Yes | Yes |
| Order Operations | Yes | Yes |
| User Management | Yes | No |

## Demo Credentials

The following in-memory accounts are configured for testing:

| Role | Username | Password |
|---|---|---|
| ADMIN | admin | admin123 |
| CUSTOMER | customer | customer123 |

**Note:** Authentication currently uses in-memory users and is not connected to the database users table.

## Prerequisites

Make sure the following tools are installed:

- JDK 21
- Node.js and npm
- Angular CLI 14
- MySQL Server
- Maven

## Database Configuration

Create a MySQL database:

```sql
CREATE DATABASE shop_db;
```

Configure your database connection in:

`shop/src/main/resources/application.properties`

Example:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/shop_db
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
```

Replace `YOUR_PASSWORD` with your MySQL password.

## How to Run the Project

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Run the Backend

Navigate to the backend directory:

```bash
cd shop
```

Run the Spring Boot application:

```bash
mvn spring-boot:run
```

Backend URL:

```text
http://localhost:8080
```

### 3. Run the Frontend

Open another terminal and navigate to the frontend directory:

```bash
cd shop-frontend
```

Install dependencies:

```bash
npm install
```

Start Angular:

```bash
ng serve
```

Frontend URL:

```text
http://localhost:4200
```

## API Base URL

```text
http://localhost:8080/api
```

Main API resources:

| Resource | Endpoint |
|---|---|
| Products | `/api/products` |
| Categories | `/api/categories` |
| Shopping Cart | `/api/users/{userId}/cart` |
| Addresses | `/api/users/{userId}/addresses` |
| Orders | `/api/users/{userId}/orders` |
| Users | `/api/users` |

## Future Improvements

- Database-backed authentication.
- Production-ready authentication and authorization.
- Payment gateway integration.
- Automated unit and integration tests.
- Advanced order status management.
- Production deployment.

## Project Status

**Proof of Concept – Core E-commerce Functionalities Implemented**

The project demonstrates a working full-stack E-commerce application and provides a foundation for future development.

---

Developed as a Full-Stack E-commerce Project using Spring Boot and Angular.

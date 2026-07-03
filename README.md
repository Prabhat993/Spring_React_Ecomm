# ShopHub — Spring Boot + React E-Commerce

> A full-stack e-commerce platform built with Spring Boot 4.1 (Java 21) backend and React 19 (Vite) frontend, backed by PostgreSQL.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Spring Boot 4.1.0, Java 21 |
| Database | PostgreSQL 15 |
| ORM | Spring Data JPA / Hibernate |
| Frontend | React 19, Vite 8, Tailwind CSS v4 |
| HTTP Client | Axios |
| Routing | React Router DOM v7 |
| Icons | Phosphor Icons |
| Build Tool | Maven (backend), npm (frontend) |

---

## High-Level Architecture Diagram

```mermaid
graph TB
    subgraph "Client (Browser)"
        UI["React Frontend\n(Vite + Tailwind CSS v4)\nPort 5173"]
    end

    subgraph "API Server"
        PC["ProductController\n/api/products\n/api/product/{id}"]
        OC["OrderController\n/api/orders\n/api/orders/place"]
        CORS["CORS Config\nAllows :5173, :3000"]
    end

    subgraph "Service Layer"
        PS["ProductService"]
        OS["OrderService"]
    end

    subgraph "Data Layer"
        PR["ProductRepo\n(JpaRepository)"]
        OR["orderRepo\n(JpaRepository)"]
    end

    subgraph "Database"
        PG[("PostgreSQL\nDB: telusko\nPort: 5432")]
    end

    UI -->|"HTTP/REST (JSON + Multipart)"| CORS
    CORS --> PC
    CORS --> OC
    PC --> PS
    OC --> OS
    PS --> PR
    OS --> PR
    OS --> OR
    PR --> PG
    OR --> PG
```

---

## Data Flow Diagram — Level 0 (Context Diagram)

```mermaid
graph LR
    Customer(["👤 Customer"]) -->|"Browse, Search,\nAdd to Cart, Order"| System(["🛒 ShopHub\nE-Commerce System"])
    Admin(["👨‍💼 Admin"]) -->|"Add/Edit/Delete\nProducts + Images"| System
    System -->|"Product listings,\nOrder confirmation"| Customer
    System -->|"CRUD confirmation,\nImage stored"| Admin
    System <-->|"Read/Write\nProduct & Order data"| DB[("🗄️ PostgreSQL")]
```

---

## Data Flow Diagram — Level 1 (System Decomposition)

```mermaid
flowchart TD
    Customer(["Customer"])
    Admin(["Admin"])

    subgraph P1["1.0 Product Management"]
        P1a["1.1 List Products"]
        P1b["1.2 Search Products"]
        P1c["1.3 Get Product Detail"]
        P1d["1.4 Add Product"]
        P1e["1.5 Update Product"]
        P1f["1.6 Delete Product"]
        P1g["1.7 Serve Image"]
    end

    subgraph P2["2.0 Order Management"]
        P2a["2.1 Add to Cart\n(client-side)"]
        P2b["2.2 Place Order"]
        P2c["2.3 View Orders"]
    end

    subgraph DS["Data Stores"]
        DS1[("D1: product")]
        DS2[("D2: order")]
        DS3[("D3: order_item")]
    end

    Customer -->|"GET /api/products"| P1a
    Customer -->|"GET /api/product/search?keyword"| P1b
    Customer -->|"GET /api/product/{id}"| P1c
    Customer -->|"Add item to cart"| P2a
    Customer -->|"POST /api/orders/place"| P2b
    Customer -->|"GET /api/orders"| P2c

    Admin -->|"POST /api/product (multipart)"| P1d
    Admin -->|"PUT /api/product/{id}"| P1e
    Admin -->|"DELETE /api/product/{id}"| P1f

    P1a --> DS1
    P1b --> DS1
    P1c --> DS1
    P1d --> DS1
    P1e --> DS1
    P1f --> DS1
    P1g --> DS1
    P2b --> DS2
    P2b --> DS3
    P2b --> DS1
    P2c --> DS2
    P2c --> DS3
```

---

## Low-Level Design — Component Diagram

```mermaid
graph TB
    subgraph "Frontend Components"
        App["App.jsx\n(Router + Layout)"]

        subgraph "Context"
            CC["CartContext\n(Cart state, addToCart,\nremoveFromCart, totalItems)"]
        end

        subgraph "Pages"
            HP["Home.jsx\n(Hero, Categories,\nFeatured Products)"]
            PP["Products.jsx\n(Grid, Search, Filters)"]
            PDP["ProductDetail.jsx\n(Full view, Add to Cart)"]
            CP["Cart.jsx\n(Cart items, Order form)"]
            OP["Orders.jsx\n(Order history table)"]
            AP["Admin.jsx\n(CRUD table + Modal)"]
        end

        subgraph "Components"
            NB["Navbar.jsx\n(Nav links, Cart badge)"]
            FT["Footer.jsx\n(Links, Brand)"]
            PC["ProductCard.jsx\n(Image, Price, Add btn)"]
        end

        subgraph "Services"
            API["api.js\n(Axios instance)\nproductApi | orderApi"]
        end
    end

    subgraph "Backend Layers"
        subgraph "Controllers"
            PCTRL["ProductController\n@RestController\n@RequestMapping(/api)"]
            OCTRL["OrderController\n@RestController"]
        end

        subgraph "Services"
            PSV["ProductService\n@Service"]
            OSV["OrderService\n@Service"]
        end

        subgraph "Repositories"
            PREP["ProductRepo\nextends JpaRepository"]
            OREP["orderRepo\nextends JpaRepository"]
        end

        subgraph "Models"
            PROD["Product\n@Entity"]
            ORD["Order\n@Entity(orders)"]
            OI["OrderItem\n@Entity"]
        end

        subgraph "DTOs"
            ORQ["OrderRequest (record)"]
            ORRP["OrderResponse (record)"]
            OIRQ["OrderItemRequest (record)"]
            OIRP["OrderItemResponse (record)"]
        end
    end

    App --> NB
    App --> FT
    App --> HP & PP & PDP & CP & OP & AP
    HP & PP & PDP --> PC
    PP & PDP & CP & OP & AP --> API
    API -->|HTTP| PCTRL & OCTRL
    PCTRL --> PSV
    OCTRL --> OSV
    PSV --> PREP
    OSV --> PREP & OREP
    PREP --> PROD
    OREP --> ORD
    ORD --> OI
    OI --> PROD
    OCTRL -.->|uses| ORQ & ORRP
    OSV -.->|uses| OIRQ & OIRP
```

---

## Database ERD (Entity Relationship Diagram)

```mermaid
erDiagram
    PRODUCT {
        int id PK
        string name
        string description
        string brand
        decimal price
        string category
        date release_date
        boolean product_avaiilabel
        int stock_quantity
        string imagename
        string image_type
        bytea image_data
    }

    ORDERS {
        bigint id PK
        string order_id UK
        string customer_name
        string email
        string status
        date order_date
    }

    ORDER_ITEM {
        int id PK
        int quantity
        decimal total_price
        int product_id FK
        bigint order_id FK
    }

    PRODUCT ||--o{ ORDER_ITEM : "included in"
    ORDERS ||--o{ ORDER_ITEM : "contains"
```

---

## API Reference

### Products

| Method | Endpoint | Description | Body |
|--------|----------|-------------|------|
| `GET` | `/api/products` | Get all products | — |
| `GET` | `/api/product/{id}` | Get product by ID | — |
| `GET` | `/api/product/{id}/image` | Get product image bytes | — |
| `GET` | `/api/product/search?keyword=` | Search products | — |
| `POST` | `/api/product` | Add product with image | `multipart: product (JSON) + image (file)` |
| `PUT` | `/api/product/{id}` | Update product | `multipart: product (JSON) + image (file)` |
| `DELETE` | `/api/product/{id}` | Delete product | — |

### Orders

| Method | Endpoint | Description | Body |
|--------|----------|-------------|------|
| `POST` | `/api/orders/place` | Place a new order | `{ customerName, email, items: [{productId, quantity}] }` |
| `GET` | `/api/orders` | Get all orders | — |

---

## Project Structure

```
Spring_React_Ecomm/
├── SpringEcommerce/                   # Backend (Spring Boot)
│   └── src/main/java/com/telusko/SpringEcommerce/
│       ├── config/
│       │   └── CorsConfig.java        # CORS configuration
│       ├── controller/
│       │   ├── ProductController.java
│       │   └── OrderController.java
│       ├── model/
│       │   ├── Product.java
│       │   ├── Order.java
│       │   ├── OrderItem.java
│       │   └── dto/
│       │       ├── OrderRequest.java
│       │       ├── OrderResponse.java
│       │       ├── OrderItemRequest.java
│       │       └── OrderItemResponse.java
│       ├── repo/
│       │   ├── ProductRepo.java
│       │   └── orderRepo.java
│       └── service/
│           ├── ProductService.java
│           └── OrderService.java
│
├── spring_Ecommerce/                  # Frontend (React + Vite)
│   └── src/
│       ├── context/
│       │   └── CartContext.jsx        # Cart state management
│       ├── services/
│       │   └── api.js                 # Axios API layer
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── Footer.jsx
│       │   └── ProductCard.jsx
│       ├── pages/
│       │   ├── Home.jsx
│       │   ├── Products.jsx
│       │   ├── ProductDetail.jsx
│       │   ├── Cart.jsx
│       │   ├── Orders.jsx
│       │   └── Admin.jsx
│       ├── App.jsx                    # Router + layout
│       ├── main.jsx                   # Entry point
│       └── index.css                  # Design system
│
├── seed-products.ps1                  # Product image seeder
└── README.md
```

---

## Setup & Running

### Prerequisites
- Java 21+
- Maven 3.9+
- Node.js 18+
- PostgreSQL 15+

### 1. Database Setup

```sql
CREATE DATABASE telusko;
```

### 2. Backend Configuration

Edit `SpringEcommerce/src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/telusko
spring.datasource.username=postgres
spring.datasource.password=YOUR_PASSWORD
spring.jpa.hibernate.ddl-auto=update
```

### 3. Start Backend

```powershell
cd SpringEcommerce
.\mvnw spring-boot:run
# Backend runs at http://localhost:8080
```

### 4. Seed Sample Products (Optional)

```powershell
# From project root, after backend is running:
.\seed-products.ps1
# Adds 15 products with images
```

### 5. Start Frontend

```powershell
cd spring_Ecommerce
npm install
npm run dev
# Frontend runs at http://localhost:5173
```

---

## Features

### Customer
- Browse all products with images, prices, and stock status
- Search products by name, brand, category, or description
- Filter by category and sort by price or name
- View full product details
- Add to cart with quantity control
- Place orders with name and email
- View order history

### Admin
- Add new products with image upload
- Edit existing products
- Delete products
- Full product table with image previews

---

## Screenshots

> Start the application and navigate to `http://localhost:5173` to see the full UI.

| Page | URL |
|------|-----|
| Home | `/` |
| Products | `/products` |
| Product Detail | `/products/:id` |
| Cart | `/cart` |
| Orders | `/orders` |
| Admin | `/admin` |

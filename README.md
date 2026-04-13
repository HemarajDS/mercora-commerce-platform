# CommerceFlow Platform

CommerceFlow Platform is a portfolio-ready enterprise commerce system built to demonstrate modern Java microservices architecture, distributed systems patterns, and a React-based multi-portal frontend.

It combines:

- customer storefront commerce
- dealer distribution workflows
- operational analytics dashboards
- CMS-oriented platform services

The project is designed to feel like a real product, not just a collection of sample APIs.

## What This Project Shows

- Java 17 + Spring Boot 3 microservices
- Spring Cloud Config, Eureka, and API Gateway
- MongoDB, Redis, and Kafka-based platform infrastructure
- JWT auth, refresh-token flow, and RBAC-ready service boundaries
- cart, order, payment, inventory, dealer, notification, and CMS service design
- React 18 frontend for storefront, admin analytics, dealer analytics, and account/order views
- derived analytics dashboards instead of static placeholder screens
- Docker-based local infrastructure setup

## Tech Stack

### Backend

- Java 17
- Spring Boot 3.x
- Spring Security 6
- Spring Cloud Config
- Eureka Discovery
- Spring Cloud Gateway
- Spring Data MongoDB
- Redis
- Apache Kafka
- WebSockets
- JUnit 5
- Mockito
- Testcontainers

### Frontend

- React 18
- TypeScript
- Vite
- Tailwind CSS
- React Router
- React Query
- Axios

### Platform / DevOps

- Docker
- Docker Compose
- GitHub Actions
- OpenAPI / Swagger

## Architecture

```mermaid
flowchart LR
    UI["React Frontend\nStorefront / Admin / Dealer / Account"] --> GW["API Gateway :8080"]

    GW --> AUTH["Auth Service :8081"]
    GW --> PROD["Product Service :8082"]
    GW --> INV["Inventory Service :8083"]
    GW --> CART["Cart Service :8084"]
    GW --> ORD["Order Service :8085"]
    GW --> PAY["Payment Service :8086"]
    GW --> DEAL["Dealer Service :8087"]
    GW --> NOTIF["Notification Service :8088"]
    GW --> CMS["CMS Service :8089"]

    CONF["Config Server :8888"] --> GW
    CONF --> AUTH
    CONF --> PROD
    CONF --> INV
    CONF --> CART
    CONF --> ORD
    CONF --> PAY
    CONF --> DEAL
    CONF --> NOTIF
    CONF --> CMS

    DISC["Discovery Server :8761"] --- GW
    DISC --- AUTH
    DISC --- PROD
    DISC --- INV
    DISC --- CART
    DISC --- ORD
    DISC --- PAY
    DISC --- DEAL
    DISC --- NOTIF
    DISC --- CMS

    MDB["MongoDB"] --- AUTH
    MDB --- PROD
    MDB --- INV
    MDB --- ORD
    MDB --- PAY
    MDB --- DEAL
    MDB --- NOTIF
    MDB --- CMS

    REDIS["Redis"] --- GW
    REDIS --- AUTH
    REDIS --- INV
    REDIS --- CART
    REDIS --- PAY
    REDIS --- DEAL

    KAFKA["Kafka"] --- PROD
    KAFKA --- INV
    KAFKA --- ORD
    KAFKA --- PAY
    KAFKA --- DEAL
    KAFKA --- NOTIF
```

## Repository Structure

```text
.
|-- api-gateway/
|-- auth-service/
|-- cart-service/
|-- cms-service/
|-- config-server/
|-- dealer-service/
|-- discovery-server/
|-- frontend/
|-- inventory-service/
|-- notification-service/
|-- order-service/
|-- payment-service/
|-- product-service/
|-- .github/
|-- docker-compose.yml
|-- pom.xml
`-- README.md
```

## Backend Services

### Platform Services

- `config-server`
  - centralized externalized configuration
- `discovery-server`
  - Eureka-based service discovery
- `api-gateway`
  - routing, correlation IDs, CORS, JWT filter, Redis rate limiting

### Core Commerce Services

- `auth-service`
  - registration, login, refresh token flow, audit trail, Redis token storage
- `product-service`
  - brands, categories, products, variants, search, pricing endpoint
- `inventory-service`
  - warehouse stock, reservations, low-stock signaling
- `cart-service`
  - cart item management, coupon flow, checkout session creation
- `order-service`
  - order lifecycle, timeline history, return request scaffolding
- `payment-service`
  - payment intent creation, idempotency, refund and webhook flow

### Business Extensions

- `dealer-service`
  - dealer onboarding, PO flow, credit checks, approvals, ledger records
- `notification-service`
  - event-driven notification orchestration for email, SMS, and in-app patterns
- `cms-service`
  - draft/publish content workflow, version history, SEO metadata scaffolding

## Frontend Coverage

The frontend is no longer just a shell. It currently includes:

- storefront home page
- product catalog listing with filters
- product detail page
- cart page
- checkout flow
- account page with order history
- admin analytics dashboard
- dealer analytics portal

### Current Frontend Behavior

- product listing and detail attempt to read real backend catalog data
- cart sync attempts to hit `cart-service`
- checkout attempts a real backend sequence:
  - checkout session
  - order creation
  - payment intent creation
- account page can sign in through `auth-service`
- order history attempts to read from `order-service`
- admin dashboard derives analytics from live catalog and order data
- dealer portal derives analytics from dealer profile, PO history, and ledger data

Where local services are not running yet, the UI falls back gracefully to demo data so the product still behaves cleanly in portfolio demos.

## Analytics and UX Highlights

### Admin Dashboard

- gross revenue
- average order value
- catalog depth
- low-stock variant pressure
- monthly revenue trend
- fulfillment status mix
- category distribution
- top-product performance
- operational alerts

### Dealer Portal

- available credit
- credit usage percentage
- monthly utilization pressure
- pending approval count
- purchase order history
- ledger exposure and reconciliation movement

## Verification Status

### Backend

- Java 17 verified locally
- Apache Maven 3.9.6 installed locally for validation
- root multi-module backend build completed successfully with:

```powershell
mvn -ntp test
```

### Frontend

- production build verified successfully with:

```powershell
npm run build
```

## Local Setup

### 1. Start Infrastructure

From the repository root:

```powershell
docker compose up -d mongodb redis kafka
```

### 2. Start Spring Platform Services

Start in this order:

1. `config-server`
2. `discovery-server`
3. `api-gateway`

### 3. Start Business Services

Then start:

1. `auth-service`
2. `product-service`
3. `inventory-service`
4. `cart-service`
5. `order-service`
6. `payment-service`
7. `dealer-service`
8. `notification-service`
9. `cms-service`

### 4. Start the Frontend

```powershell
cd frontend
npm install
npm run dev
```

### 5. Verify Key Endpoints

- Gateway: `http://localhost:8080`
- Config Server: `http://localhost:8888`
- Eureka Dashboard: `http://localhost:8761`

## Docker Compose

The root [`docker-compose.yml`](/C:/Users/CapulusTech/Documents/New%20project/docker-compose.yml) currently provisions:

- MongoDB
- Redis
- Kafka
- Config Server
- Discovery Server
- API Gateway
- Auth Service
- Product Service
- Inventory Service
- Cart Service
- Order Service
- Payment Service
- Dealer Service
- Notification Service
- CMS Service

## Strong Portfolio Talking Points

- end-to-end microservices monorepo with real platform concerns
- clean separation of commerce, dealer, payment, inventory, and CMS domains
- frontend and backend both demonstrate integration thinking, not isolated toy pages
- dashboards derive metrics from service data instead of hardcoded cards
- graceful fallback design keeps demos reliable even when every local service is not running

## Current Gaps / Next Improvements

This repository is already strong for a portfolio, but it is still evolving. The main next improvements are:

- stronger end-to-end service integration tests
- full auth propagation instead of demo-friendly headers in some frontend flows
- real order tracking page with timeline-first UX
- admin management screens for catalog, inventory, and CMS editing
- deeper external integrations such as S3, provider webhooks, and messaging services

## Resume-Friendly Summary

Built an enterprise-style commerce platform using Java 17, Spring Boot microservices, MongoDB, Redis, Kafka, and React. Implemented customer storefront flows, order/payment orchestration, dealer portal analytics, admin dashboards, distributed service infrastructure, and portfolio-ready multi-module architecture.

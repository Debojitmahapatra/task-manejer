# Scalability Considerations

This document outlines the architectural decisions and future evolutions required as this Task Management application scales to serve thousands or millions of users.

## 1. Database Scaling
Currently, we use a single PostgreSQL instance. As traffic scales horizontally:
- **Read Replicas**: Configure PG read replicas to handle heavy `GET` requests (e.g., retrieving tasks), leaving the master instance dedicated to writes (`POST`, `PUT`, `DELETE`).
- **Connection Pooling**: Utilize a connection pooler like `PgBouncer` to manage thousands of concurrent database connections without overwhelming the database instance memory.

## 2. In-Memory Caching (Redis)
Database queries are currently executed directly against Postgres.
- Implement **Redis** as a caching layer to store frequently accessed data like user profiles (`req.user`) in the Auth middleware, avoiding a `findByPk` DB hit for every single authenticated request.
- We can cache commonly requested `GET /api/v1/tasks` endpoints, invalidating the cache when a task is updated or deleted.

## 3. Load Balancing and Horizontal Scaling
- Use a Load Balancer (e.g., AWS ALB, NGINX) to distribute incoming traffic across multiple instances of the Node.js Express server.
- Containerization: Deploy the application using Docker and orchestrate multiple backend instances using Kubernetes (K8s) or AWS ECS, adjusting instances dynamically based on CPU/Memory thresholds.

## 4. Transition to Microservices
If domain logic becomes too complex (e.g., adding billing, massive notifications, advanced reporting):
- The monolithic backend (`/src`) can be decoupled into discrete, independently deployable Microservices based on domain logic (e.g., `AuthService`, `TaskService`, `NotificationService`).
- Services will communicate asynchronously via an Event Broker like RabbitMQ or Apache Kafka. Use an API Gateway to properly route client requests to the right microservice.

## 5. Background Jobs (Worker Queues)
Any heavyweight or long-running tasks (like generating an end-of-week task summary report, or sending lots of email notifications) should be pushed into a task queue (`BullMQ` + `Redis`) so they execute out-of-band and do not block the Node.js event loop.

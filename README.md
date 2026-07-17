# React + Spring Boot Calculator

A web calculator with a React frontend and Spring Boot backend.

## Features

- Login with session-based authentication
- Calculator with keyboard support
- Calculation history stored in the database (per user)
- Paginated history panel
- Classic / Neobrutalism theme toggle

## Default users


| Username | Password |
| -------- | -------- |
| nick     | 1234     |
| user1    | 1234     |
| myrt     | aaaa     |
| gus      | 1234     |


## Prerequisites

**Local development**

- Node.js 18+
- Java 26+
- Maven 3.9+ (or run the backend from IntelliJ IDEA)
- PostgreSQL (local install)

**Docker**

- [Docker](https://docs.docker.com/get-docker/) and Docker Compose (includes PostgreSQL — no local database install needed)



## Run locally



### 1. Database

Create the databases once:

```bash
createdb calculator
createdb calculator-test
```



### 2. Backend (port 8080)

```bash
cd backend
mvn spring-boot:run
```

Connection defaults (override with env vars `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`):


| Setting  | Default                                       |
| -------- | --------------------------------------------- |
| URL      | `jdbc:postgresql://localhost:5432/calculator` |
| Username | your OS user                                  |
| Password | empty                                         |


Hibernate creates/updates tables on startup. Default users are seeded automatically.

### 3. Frontend (port 5173)

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). Vite proxies `/api` and `/auth` to the backend.

## Run with Docker

Docker Compose runs three services: PostgreSQL, the Spring Boot backend, and an nginx-served React frontend.

```bash
docker compose up --build
```

Open [http://localhost:3000](http://localhost:3000). The frontend container serves the built React app and proxies `/api` and `/auth` to the backend over the internal Docker network.


| Service  | Host URL                                       | Notes                                     |
| -------- | ---------------------------------------------- | ----------------------------------------- |
| Frontend | [http://localhost:3000](http://localhost:3000) | nginx on port 80 inside the container     |
| Backend  | [http://localhost:8080](http://localhost:8080) | Spring Boot API (also reachable directly) |
| Postgres | internal only                                  | `postgres:5432` from other containers     |


PostgreSQL data persists in the `postgres_data` Docker volume. The backend waits for Postgres to become healthy before starting.

### Environment variables

Copy `.env.example` to `.env` to override database credentials:

```bash
cp .env.example .env
```


| Variable            | Default      |
| ------------------- | ------------ |
| `POSTGRES_DB`       | `calculator` |
| `POSTGRES_USER`     | `calculator` |
| `POSTGRES_PASSWORD` | `calculator` |


These are passed to both the Postgres container and the backend (`DB_URL`, `DB_USERNAME`, `DB_PASSWORD`).

### Docker images


| File                 | Builds                                                       |
| -------------------- | ------------------------------------------------------------ |
| `Dockerfile`         | Frontend — Node 22 build stage, nginx Alpine runtime         |
| `backend/Dockerfile` | Backend — Maven 3.9 + Temurin 26 build stage, JRE 26 runtime |




### Useful commands

```bash
docker compose up --build -d   # start detached
docker compose down          # stop containers
docker compose down -v       # stop and remove database volume
```



## Testing



### Frontend

Frontend tests use [Vitest](https://vitest.dev/) with React Testing Library.

```bash
npm test          # watch mode
npm run test:run  # single run (CI-friendly)
```


| File                                 | Coverage                                               |
| ------------------------------------ | ------------------------------------------------------ |
| `src/lib/calculatorUtils.test.js`    | Calculator math, formatting, display, keyboard mapping |
| `src/components/Calculator.test.jsx` | UI interactions, chained operations, keyboard input    |
| `src/api/client.test.js`             | API client (`login`, `logout`, history endpoints)      |




### Backend

```bash
cd backend
mvn test
```

Integration tests use `@SpringBootTest` with MockMvc against the full application stack. Tests run against a local PostgreSQL database (`calculator-test`) via the `test` profile.

Coverage includes:

- Authentication (login, logout, protected routes)
- User lookup
- Calculation history (save, validation, counts, paging)



## API endpoints


| Method | Path                             | Description                                                     |
| ------ | -------------------------------- | --------------------------------------------------------------- |
| POST   | `/auth/login`                    | Login `{ username, password }` (requires `X-XSRF-TOKEN` header) |
| POST   | `/auth/logout`                   | Logout (requires `X-XSRF-TOKEN` header)                         |
| GET    | `/auth/csrf`                     | Bootstrap CSRF cookie (`XSRF-TOKEN`)                            |
| GET    | `/api/me`                        | Current session user                                            |
| GET    | `/api/history`                   | All calculations                                                |
| POST   | `/api/history`                   | Save calculation `{ calculation }` (user from session)          |
| GET    | `/api/userHistory`               | Current user's history                                          |
| GET    | `/api/calculationCount`          | Count for current user                                          |
| GET    | `/api/pagingHistory?page=&size=` | Paginated history (`page` ≥ 0, `size` 1–50)                     |




### Error responses

Failed requests return JSON:

```json
{ "error": "Human-readable message", "field": "optional-field-name" }
```

`field` is omitted when not applicable (e.g. 401/403).
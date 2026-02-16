# Portfolio Website

## Tech Stack
-   **Frontend**: Next.js 15, React, TypeScript
-   **Backend**: Spring Boot 3 (Java), Spring Data JPA, REST API
-   **Database**: MySQL
-   **Styling**: Vanilla CSS Modules (no Tailwind dependency)
-   **Animations**: Framer Motion
-   **Icons**: Lucide React

## Setup Instructions

### 1. Backend (Spring Boot)
1.  Navigate to the `backend` directory: `cd backend`
2.  Update database credentials in `src/main/resources/application.properties` with your MySQL connection details (port 8080).
3.  Run the application using Maven:
    ```bash
    mvn spring-boot:run
    ```
    The backend server will start on `http://localhost:8080`.

### 2. Frontend (Next.js)
1.  Install Dependencies (from root):
    ```bash
    npm install
    ```
2.  Run Development Server:
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) with your browser.

## Features
-   **Contact Form**: Submits messages to the Spring Boot backend (`POST http://localhost:8080/api/contact`), which saves them to a MySQL database.
-   **Portfolio API**: `GET /api/portfolio` (Next.js) serves static portfolio JSON.
-   **Dynamic UI**: Premium dark mode design with animations.

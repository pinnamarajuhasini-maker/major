# MERN-Stack Student Portfolio & Placement Portal

A premium, full-featured web application designed to empower students to build professional developer portfolios and connect directly with career opportunities, while providing recruiters and administrators with analytics, candidate search tools, and job management capabilities.

---

## 🌟 Key Features

### 🎓 For Students
*   **Dynamic Portfolio Builder:** Showcase skills, projects, academic history (CGPA, department), work experience, certificates, and professional social links (GitHub, LinkedIn, Twitter).
*   **Job Discovery & Application:** Browse active job openings posted by administrators, view role requirements and details, and apply with a single click.
*   **Real-time Placement Status:** Track and update status from *Seeking Internship*, *Unplaced*, to *Placed*.

### 🔑 For Administrators / Placement Officers
*   **Interactive Insights Dashboard:** View real-time placement statistics, including overall placement rates, average CGPA of students, and department-wise recruitment ratios.
*   **Candidate Management:** Add new student profiles directly to the portal.
*   **Job Creation Portal:** Post new job openings with detail fields (role description, salary, location, and requirements).
*   **Application Tracking:** View the list of applicants for each job with student information (CGPA, department, status, contact info).

### 🔍 For Public Visitors & Recruiters
*   **Talent Search & Discovery:** Filter and search candidate portfolios by:
    *   Name (case-insensitive keyword matching)
    *   Core Skills (e.g., React, Python)
    *   Minimum CGPA threshold
    *   Academic Department
    *   Placement Status

---

## 🛠️ Technology Stack

### Frontend
*   **Library:** React 19
*   **Build Tool:** Vite
*   **Routing:** React Router v7
*   **Icons:** Lucide React
*   **Styling:** Clean Vanilla CSS with custom theme variables, dark/light theme options, responsive glassmorphic cards, and hover transitions.

### Backend
*   **Runtime:** Node.js
*   **Framework:** Express.js
*   **Authentication:** JWT (JSON Web Tokens) & Password Hashing (BcryptJS)
*   **Database ODM:** Mongoose (MongoDB)

---

## 📂 Project Structure

```text
mini2/
├── backend/                  # Express REST API
│   ├── middleware/           # JWT verification middlewares
│   ├── models/               # MongoDB models (Student, Job)
│   ├── routes/               # API Router Handlers (Auth, Jobs, Portfolios, Stats)
│   ├── server.js             # API entrypoint, Database connection & Seeding logic
│   └── package.json
└── frontend/                 # React SPA
    ├── src/
    │   ├── components/       # Global Navbar, Protected Routes, Student Cards
    │   ├── context/          # Auth Context & Global API States
    │   ├── pages/            # Page Views (Home, Dashboard, Jobs, Search, Login, Register)
    │   ├── App.jsx           # Routing & Layout configuration
    │   └── main.jsx
    └── package.json
```

---

## 🚀 Getting Started

### Prerequisites
*   Node.js (v18+ recommended)
*   MongoDB running locally (`mongodb://127.0.0.1:27017`) or a MongoDB Atlas connection string.

### Setup Instructions

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/your-username/student-portfolio-placement-portal.git
    cd student-portfolio-placement-portal
    ```

2.  **Configure Environment Variables**
    Create a `.env` file in the `backend/` directory:
    ```env
    PORT=5000
    MONGODB_URI=mongodb://127.0.0.1:27017/student_portfolio
    JWT_SECRET=your_super_secret_jwt_key
    ```

3.  **Install Dependencies & Start the Backend**
    ```bash
    cd backend
    npm install
    npm run dev
    ```
    *Note: The server will automatically connect to MongoDB and seed the database with a pre-configured Admin account and several sample student profiles if the database is empty.*

4.  **Install Dependencies & Start the Frontend**
    Open a new terminal window:
    ```bash
    cd frontend
    npm install
    npm run dev
    ```

5.  **Open the Application**
    Navigate to `http://localhost:5173` in your browser.

---

## 🛡️ Pre-seeded Test Accounts

When the database is initialized, it is seeded with the following login credentials for quick testing:

| Role | Email | Password |
| :--- | :--- | :--- |
| **Administrator** | `admin@placement.com` | `AdminPassword123` |
| **Student** | `john.doe@gmail.com` | `Password123` |

---

## 📝 API Endpoints

### Authentication (`/api/auth`)
*   `POST /api/auth/register` - Create a student profile
*   `POST /api/auth/login` - Authenticate user & return JWT token
*   `GET /api/auth/me` - Fetch profile metadata of the currently authenticated user

### Portfolios (`/api/portfolios`)
*   `GET /api/portfolios` - Fetch list of student portfolios with search & filter queries
*   `GET /api/portfolios/:id` - Fetch details of a single candidate portfolio
*   `POST /api/portfolios` - Direct creation of a student profile (Admin only)
*   `PUT /api/portfolios/:id` - Update portfolio details (Self/Admin only)

### Jobs (`/api/jobs`)
*   `GET /api/jobs` - Retrieve all active jobs
*   `GET /api/jobs/:id` - Fetch details for a specific job opening
*   `POST /api/jobs` - Publish a new job opening (Admin only)
*   `POST /api/jobs/:id/apply` - Apply to a job listing (Student only)

### Statistics (`/api/stats`)
*   `GET /api/stats` - Fetch placement rate, counts, average CGPA, and department-wise hiring metrics

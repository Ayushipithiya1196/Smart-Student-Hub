# Smart Student Hub - Centralized Digital Platform for HEIs

A full-stack web application for comprehensive student activity records, institutional verification workflows, digital portfolios, and administrative analytics in Higher Education Institutions (HEIs).

---

## 🚀 System Architecture

- **Frontend**: React 19, Vite, Tailwind CSS, Lucide Icons, Recharts
- **Backend**: Node.js, Express.js (ES Modules, RESTful API)
- **Database**: MongoDB (Mongoose ODM)
- **Authentication**: JWT (JSON Web Tokens) with Role-Based Access Control (`student`, `faculty`, `admin`)
- **File Storage**: Multer disk storage for student certificate verification uploads

---

## 🛠️ Getting Started & Quick Start

### 1. Install Dependencies

```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd server
npm install
cd ..
```

### 2. Configure Environment Variables

The backend configuration is located in `server/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/smart_student_hub
JWT_SECRET=super_secret_jwt_key_smart_student_hub_2026_secure
JWT_EXPIRE=30d
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### 3. Seed Database (Optional but Recommended)

To seed demo users (Student, Faculty, Admin), sample achievements, opportunities, and notifications:

```bash
npm run seed
```

### 4. Run the Backend & Frontend

```bash
# Terminal 1: Run Backend API Server (Port 5000)
npm run server

# Terminal 2: Run Frontend Dev Server (Port 5173)
npm run dev
```

---

## 📡 Backend API Endpoints Reference

### 🔐 Authentication (`/api/v1/auth`)
- `POST /api/v1/auth/register` - Student registration
- `POST /api/v1/auth/login` - User login & JWT issuance
- `GET /api/v1/auth/me` - Fetch logged-in user profile
- `PUT /api/v1/auth/profile` - Update profile information
- `PUT /api/v1/auth/change-password` - Change password

### 🏆 Activity Submissions (`/api/v1/activities`)
- `POST /api/v1/activities` - Submit new activity (Student)
- `GET /api/v1/activities/my` - Fetch logged-in student's activities
- `GET /api/v1/activities` - Fetch all activities with filtering (Faculty/Admin)
- `GET /api/v1/activities/:id` - Fetch activity by ID
- `PUT /api/v1/activities/:id` - Update pending submission (Student)
- `PUT /api/v1/activities/:id/resubmit` - Resubmit rejected activity (Student)
- `DELETE /api/v1/activities/:id` - Delete activity submission (Student/Admin)

### 🧑‍🏫 Faculty Verification Queue (`/api/v1/faculty`)
- `GET /api/v1/faculty/dashboard` - Faculty verification summary stats
- `GET /api/v1/faculty/pending` - Pending verification queue
- `GET /api/v1/faculty/reviewed` - Previously reviewed activities log
- `PUT /api/v1/faculty/activities/:id/approve` - Approve activity submission
- `PUT /api/v1/faculty/activities/:id/reject` - Reject activity submission with remarks

### 👑 Admin Management (`/api/v1/admin`)
- `GET /api/v1/admin/dashboard` - HEI admin metrics & analytics
- `GET /api/v1/admin/users` - User management list with search & filter
- `PUT /api/v1/admin/users/:id/status` - Activate/Deactivate user account
- `PUT /api/v1/admin/users/:id/role` - Update user role (`student`, `faculty`, `admin`)
- `GET /api/v1/admin/reports` - Generate institutional activity report
- `GET /api/v1/admin/reports/csv` - Export institutional report as CSV file

### 🎓 Verified Portfolio (`/api/v1/portfolio`)
- `GET /api/v1/portfolio/me` - Get logged-in student's verified digital portfolio
- `GET /api/v1/portfolio/student/:id` - Public/Verified portfolio by Student ID

### 💼 Opportunities (`/api/v1/opportunities`)
- `GET /api/v1/opportunities` - Get active internships, hackathons & jobs
- `POST /api/v1/opportunities` - Post new opportunity (Admin)
- `PUT /api/v1/opportunities/:id` - Edit opportunity (Admin)
- `DELETE /api/v1/opportunities/:id` - Remove opportunity (Admin)

### 🔔 Notifications (`/api/v1/notifications`)
- `GET /api/v1/notifications` - Fetch user notifications
- `PUT /api/v1/notifications/:id/read` - Mark single notification as read
- `PUT /api/v1/notifications/read-all` - Mark all notifications as read

### 📄 Certificates (`/api/v1/certificates`)
- `POST /api/v1/certificates/upload` - Upload & attach certificate (PDF/JPG/PNG)
- `GET /api/v1/certificates/activity/:activityId` - Get certificate record for an activity

---

## 🔑 Demo Login Credentials (after `npm run seed`)

- **Student**: `student@demo.com` / `password123`
- **Faculty**: `faculty@demo.com` / `password123`
- **Admin**:   `admin@demo.com`   / `password123`

# CreatorHub – Social Media Management Platform
> **Master of Computer Applications (MCA) Project**  
> **Technology Stack:** MongoDB, Express.js, React.js (Vite), Node.js (MERN) + Tailwind CSS

---

## 1. Project Introduction

**CreatorHub** is a modern, unified social media management web application crafted specifically for independent content creators, YouTubers, freelancers, Instagram influencers, and digital marketers. In today's digital landscape, creators distribute content across multiple platforms simultaneously. CreatorHub provides an intuitive, single-pane cockpit where creators can draft, plan, schedule, track, and measure engagement across all their media channels without tab fatigue.

This project was developed as a university **MCA Final Year / Capstone Practical Project**. It adheres to clean, beginner-friendly coding practices using vanilla JavaScript, modular component architecture, and the React Context API—making it exceptionally easy to demonstrate and explain during viva examinations and technical defense sessions.

---

## 2. Problem Statement

Modern content creators face significant operational hurdles:
1. **Platform Fragmentation**: Switching constantly between Instagram Creator Studio, YouTube Studio, LinkedIn, and X/Twitter wastes time and causes disjointed content schedules.
2. **Scheduling Disorganization**: Managing release dates across spreadsheets or calendar apps leads to missed deadlines and inconsistent posting.
3. **Scattered Performance Metrics**: Evaluating whether content resonated requires logging into disparate analytical dashboards with differing metrics.
4. **Complexity of Enterprise Tools**: Existing commercial solutions (e.g., Hootsuite, Buffer) are costly, bloated with corporate workflows, and difficult for individual creators and students to navigate.

---

## 3. Project Objectives

- **Centralized Dashboard**: Provide real-time high-level visibility into total published, scheduled, and draft content with engagement summaries.
- **Full CRUD Management**: Enable creators to create, view, search, filter, edit, and delete social media posts seamlessly.
- **Visual Monthly Content Calendar**: Offer an interactive monthly calendar where creators can visualize scheduled releases and click any date to plan upcoming content.
- **Performance Analytics**: Aggregate likes, comments, shares, and engagement rates by platform and content format.
- **Secure Authentication & Data Privacy**: Implement JSON Web Tokens (JWT) and salted bcrypt password hashing so that every creator's content and accounts remain strictly private.
- **Responsive SaaS UI**: Design a responsive interface with Tailwind CSS that functions on desktop, laptop, tablet, and mobile screens.

---

## 4. Key Features

- **Role-Based Access Control (Admin vs. Creator)**:
  - **Creator Role (`creator`)**: Content authors who create, schedule, edit, and publish posts, manage connected channels, and view personal engagement analytics.
  - **Platform Administrator Role (`admin`)**: Dedicated system supervisor who monitors all creators, reviews platform-wide feeds, tracks global telemetry, and moderates content (monitoring-only mode).
  - Quick one-click demo login buttons on the login screen for both **Creator** (`creator@demo.com`) and **Admin** (`admin@demo.com`).
- **Post Details & Live Social Media Mockup Modal**:
  - Clicking any post (on the Dashboard, Content Manager, or Calendar) opens an interactive full-screen preview.
  - Features a realistic mobile social media post frame (Instagram, YouTube, LinkedIn, Twitter/X) complete with creator handle, cover media, format badge, and live engagement action bar.
  - Displays creator author card, publishing timeline, and full engagement breakdown (likes, comments, shares, engagement rate).
- **Creators Directory & Platform Oversight (Admin Mode)**:
  - Accessible via `/creators` for administrators.
  - Searchable list of all registered creators with their total post counts, published/scheduled ratios, engagement totals, and connected channels.
  - One-click deep link to filter and inspect any creator's specific posts.
- **Creator Dashboard**:
  - 4 Dynamic statistics cards (Total Posts, Published Posts, Scheduled Posts, Total Engagement).
  - Interactive monthly audience engagement trend chart (Recharts).
  - Active platform reach snapshot.
  - Recent posts feed and upcoming content schedule.
  - Quick post creation action button.
- **My Content (CRUD & Filtering)**:
  - Real-time search across titles, captions, and hashtags.
  - Multi-criteria filtering by Platform (Instagram, YouTube, LinkedIn, Facebook, Twitter), Status (Draft, Scheduled, Published), and Format (Image, Video, Reel, Short, Carousel, Post).
  - Edit modal to update captions, formats, dates, and media.
  - Safe deletion with two-step confirmation modal.
  - Sample image URL preset selector.
- **Content Calendar**:
  - Interactive 7-day grid view of the active month.
  - Color-coded badges for posts scheduled on each date.
  - Click any calendar date cell to automatically schedule content on that date.
  - Month-by-month navigation with a quick "Today" reset button.
- **Analytics & Reporting**:
  - Metric breakdown: Total Likes, Comments, Shares, and Engagement Rate %.
  - 6-Month monthly interaction bar chart.
  - Channel performance comparison table.
  - Content format distribution donut chart.
  - Clear university disclaimer explaining real MongoDB aggregates vs. simulated social media projections.
- **Social Media Platforms**:
  - Add and manage channels (Instagram, YouTube, LinkedIn, Facebook, Twitter).
  - Live follower count simulation and sync status indicator.
  - Disconnect channels with confirmation.
- **Profile & Account Management**:
  - View account credentials and registration date.
  - Edit display name and public creator bio.
  - Change password with current password verification.

---

## 5. Technology Stack

### Frontend
| Component | Technology | Description |
|---|---|---|
| **Build Tool** | Vite 5.x | Ultra-fast development server and optimized bundle build |
| **Library** | React.js 18.x | Modular UI built with functional components |
| **Language** | JavaScript (ES6+) | Standard, beginner-friendly modern JavaScript |
| **Routing** | React Router DOM v6 | Single Page Application (SPA) routing & protected routes |
| **Styling** | Tailwind CSS 3.x | Utility-first responsive CSS styling |
| **Icons** | Lucide React | Clean, modern vector icons |
| **Charts** | Recharts 2.x | Declarative, responsive SVG charting library |
| **State / Auth** | React Context API | Global authentication state and token management |
| **HTTP Client** | Native Fetch API | Clean promise-based requests to the backend REST API |

### Backend
| Component | Technology | Description |
|---|---|---|
| **Runtime** | Node.js | Non-blocking, event-driven JavaScript server environment |
| **Framework** | Express.js 4.x | Minimalist RESTful API routing and middleware |
| **Database** | MongoDB Atlas / Local | NoSQL document database storing users, posts, and platforms |
| **ODM** | Mongoose 8.x | Object Data Modeling library with strict schema validation |
| **Authentication** | JSON Web Tokens (`jsonwebtoken`) | Stateless token-based session management |
| **Encryption** | `bcryptjs` | Salted hashing for secure password storage |
| **CORS** | `cors` | Cross-Origin Resource Sharing middleware for frontend calls |
| **Environment** | `dotenv` | Secure configuration variable loader from `.env` files |

---

## 6. System Requirements

- **Node.js**: v18.0.0 or higher (Tested on Node v20/v24)
- **NPM**: v9.0.0 or higher
- **MongoDB**: Active MongoDB Atlas cluster URI **OR** locally running `mongod` service (v6.0+)
- **Modern Web Browser**: Google Chrome, Mozilla Firefox, Microsoft Edge, or Safari

---

## 7. Project Folder Structure

```
creatorhub/
├── package.json                   # Root package with monorepo convenience scripts
├── README.md                      # Comprehensive university project documentation
├── .gitignore                     # Git ignore rules for node_modules and .env
│
├── backend/                       # Node.js + Express REST API
│   ├── config/
│   │   └── db.js                  # Mongoose database connection setup
│   ├── controllers/
│   │   ├── authController.js      # Register, login, getMe, starter data seeding
│   │   ├── postController.js      # CRUD operations, filtering, search, metrics
│   │   ├── platformController.js  # Connect & disconnect platform accounts
│   │   ├── analyticsController.js # Aggregated metrics and engagement trends
│   │   └── userController.js       # Profile updates and password change
│   ├── middleware/
│   │   └── authMiddleware.js      # JWT Bearer token verification middleware
│   ├── models/
│   │   ├── User.js                # User Mongoose schema
│   │   ├── Post.js                # Social media post Mongoose schema
│   │   └── Platform.js            # Connected platform account Mongoose schema
│   ├── routes/
│   │   ├── authRoutes.js          # /api/auth routes
│   │   ├── postRoutes.js          # /api/posts routes
│   │   ├── platformRoutes.js      # /api/platforms routes
│   │   ├── analyticsRoutes.js     # /api/analytics routes
│   │   └── userRoutes.js          # /api/users routes
│   ├── server.js                  # Express app entry point & port listener
│   ├── .env.example               # Backend environment variables template
│   ├── .env                       # Active environment variables
│   └── package.json               # Backend dependencies and start scripts
│
└── frontend/                      # React.js + Vite Client Application
    ├── public/                    # Static assets
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx         # Top navigation bar with search & user menu
    │   │   ├── Sidebar.jsx        # Responsive navigation sidebar
    │   │   ├── ProtectedRoute.jsx # Route guard checking user authentication
    │   │   ├── StatCard.jsx       # Reusable statistics card widget
    │   │   ├── PostCard.jsx       # Social post card with platform badges & actions
    │   │   ├── PostModal.jsx      # Modal form for creating & editing posts
    │   │   └── DeleteConfirmModal.jsx # Confirmation dialog before deleting
    │   ├── context/
    │   │   └── AuthContext.jsx    # React Context for login, logout, and token state
    │   ├── pages/
    │   │   ├── LoginPage.jsx      # User login page with demo auto-fill
    │   │   ├── RegisterPage.jsx   # New user registration page
    │   │   ├── DashboardPage.jsx  # Main cockpit with stats, charts, and feeds
    │   │   ├── ContentPage.jsx    # Full CRUD post manager with search & filters
    │   │   ├── CalendarPage.jsx   # Interactive monthly content release calendar
    │   │   ├── AnalyticsPage.jsx  # Charts, performance metrics, and format split
    │   │   ├── PlatformsPage.jsx  # Connected social media accounts manager
    │   │   └── ProfilePage.jsx    # User profile and password security settings
    │   ├── services/
    │   │   └── api.js             # Centralized Fetch API communication layer
    │   ├── App.jsx                # Router configuration & dashboard layout
    │   ├── main.jsx               # React DOM root entry
    │   └── index.css              # Tailwind CSS styles and custom scrollbar
    ├── index.html                 # HTML shell
    ├── tailwind.config.js         # Tailwind configuration & custom brand colors
    ├── postcss.config.js          # PostCSS configuration
    ├── vite.config.js             # Vite configuration
    ├── .env.example               # Frontend environment variables template
    ├── .env                       # Frontend active environment variables
    └── package.json               # Frontend dependencies and scripts
```

---

## 8. Installation & Setup Instructions

### Step 1: Clone or Navigate to the Project
```bash
cd "creator hub"
```

### Step 2: Install Dependencies
You can install both backend and frontend dependencies using the root convenience command:
```bash
npm run install:all
```
*Or install individually:*
```bash
# Install backend packages
cd backend
npm install

# Install frontend packages
cd ../frontend
npm install
cd ..
```

---

## 9. MongoDB Database Configuration

### Option A: Local MongoDB (Default)
If you have MongoDB installed locally, ensure the service is running:
- **macOS (Homebrew)**: `brew services start mongodb/brew/mongodb-community`
- **Windows**: Start the MongoDB service via `services.msc`
- **Linux**: `sudo systemctl start mongod`

The default connection string in `backend/.env` is:
```env
MONGO_URI=mongodb://127.0.0.1:27017/creatorhub
```

### Option B: MongoDB Atlas (Cloud)
1. Log in to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a free **M0 Shared Cluster**.
3. Under **Database Access**, create a user (e.g. `creatoradmin`) and assign read/write privileges.
4. Under **Network Access**, add IP `0.0.0.0/0` (Allow Access from Anywhere).
5. Click **Connect** -> **Drivers** -> Copy the connection string.
6. Open `backend/.env` and replace `MONGO_URI`:
```env
MONGO_URI=mongodb+srv://creatoradmin:<your_password>@cluster0.xxxxx.mongodb.net/creatorhub?retryWrites=true&w=majority
```

---

## 10. Environment Variables Configuration

### Backend (`backend/.env`)
```env
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/creatorhub
JWT_SECRET=creatorhub_mca_secret_key_2026
```

### Frontend (`frontend/.env`)
```env
VITE_API_URL=http://localhost:5001/api
```

---

## 11. Running the Application

Open two separate terminal windows or tabs:

### Terminal 1: Start Backend Server
```bash
cd backend
npm run dev
# OR: npm start
```
*Output:*
```
✅ MongoDB Connected: 127.0.0.1
🚀 CreatorHub Server running in development mode on port 5001
📡 Local API URL: http://localhost:5001
```

### Terminal 2: Start Frontend Application
```bash
cd frontend
npm run dev
```
*Output:*
```
  VITE v5.2.11  ready in 240 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

Open your browser and navigate to **`http://localhost:5173`**.

---

## 12. REST API Documentation

All routes except `/api/auth/register` and `/api/auth/login` require the HTTP header:
`Authorization: Bearer <your_jwt_token>`

### 1. Authentication Routes (`/api/auth`)
| Method | Endpoint | Access | Description | Request Body |
|---|---|---|---|---|
| `POST` | `/api/auth/register` | Public | Register new creator | `{ name, email, password, confirmPassword }` |
| `POST` | `/api/auth/login` | Public | Authenticate user & receive JWT | `{ email, password }` |
| `GET` | `/api/auth/me` | Private | Retrieve logged-in creator profile | None |

### 2. Posts CRUD Routes (`/api/posts`)
| Method | Endpoint | Access | Description | Query / Body Parameters |
|---|---|---|---|---|
| `GET` | `/api/posts` | Private | Get all user's posts (with filters) | `?search=...&platform=...&status=...&contentType=...` |
| `POST` | `/api/posts` | Private | Create a new post | `{ title, caption, platform, contentType, imageUrl, status, scheduledDate }` |
| `GET` | `/api/posts/:id` | Private | Get single post details by ID | None |
| `PUT` | `/api/posts/:id` | Private | Update an existing post | `{ title, caption, platform, contentType, imageUrl, status, scheduledDate }` |
| `DELETE` | `/api/posts/:id` | Private | Permanently delete a post | None |

### 3. Platforms Routes (`/api/platforms`)
| Method | Endpoint | Access | Description | Request Body |
|---|---|---|---|---|
| `GET` | `/api/platforms` | Private | Get all connected social accounts | None |
| `POST` | `/api/platforms` | Private | Link a new social channel | `{ platformName, username, profileUrl }` |
| `DELETE` | `/api/platforms/:id` | Private | Disconnect a platform account | None |

### 4. Analytics Routes (`/api/analytics`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/analytics` | Private | Get aggregated metrics, platform breakdown, and 6-month trends |

### 5. Admin Oversight Routes (`/api/admin`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/admin/creators` | Private (Admin) | Retrieve complete creators directory with post statistics and channels |

### 6. User Profile Routes (`/api/users`)
| Method | Endpoint | Access | Description | Request Body |
|---|---|---|---|---|
| `PUT` | `/api/users/profile` | Private | Update user display name & bio | `{ name, bio }` |
| `PUT` | `/api/users/change-password` | Private | Change account password | `{ currentPassword, newPassword, confirmNewPassword }` |

---

## 13. Database Schema Explanation

### 1. User Model (`backend/models/User.js`)
```javascript
{
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, minlength: 6 }, // Bcrypt hash
  bio: { type: String, default: 'Content Creator & Digital Storyteller' },
  avatar: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now }
}
```

### 2. Post Model (`backend/models/Post.js`)
```javascript
{
  userId: { type: ObjectId, ref: 'User', required: true },
  title: { type: String, required: true, trim: true },
  caption: { type: String, required: true },
  platform: { 
    type: String, 
    enum: ['Instagram', 'YouTube', 'Facebook', 'LinkedIn', 'Twitter'], 
    default: 'Instagram' 
  },
  contentType: { 
    type: String, 
    enum: ['Image', 'Video', 'Reel', 'Short', 'Carousel', 'Post'], 
    default: 'Image' 
  },
  imageUrl: { type: String, default: '' },
  status: { 
    type: String, 
    enum: ['Draft', 'Scheduled', 'Published'], 
    default: 'Draft' 
  },
  scheduledDate: { type: Date, default: null },
  likes: { type: Number, default: 0 },
  comments: { type: Number, default: 0 },
  shares: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
}
```

### 3. Platform Model (`backend/models/Platform.js`)
```javascript
{
  userId: { type: ObjectId, ref: 'User', required: true },
  platformName: { 
    type: String, 
    enum: ['Instagram', 'YouTube', 'Facebook', 'LinkedIn', 'Twitter'], 
    required: true 
  },
  username: { type: String, required: true, trim: true },
  connectionStatus: { 
    type: String, 
    enum: ['Connected', 'Disconnected', 'Pending'], 
    default: 'Connected' 
  },
  followersCount: { type: Number, default: 2500 },
  profileUrl: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now }
}
```

---

## 14. React Architecture & Concepts Used

### List of React Components
1. **`App.jsx`**: Root routing setup; registers public routes (`/login`, `/register`) and wraps dashboard pages inside `ProtectedRoute` and `DashboardLayout`.
2. **`Navbar.jsx`**: Top application bar containing branding, global search, notification popover with sample alerts, user profile dropdown, and mobile menu toggle.
3. **`Sidebar.jsx`**: Responsive left-hand navigation sidebar displaying links with active route highlighting (Dashboard, My Content, Content Calendar, Analytics, Platforms, Profile, Logout).
4. **`ProtectedRoute.jsx`**: High-level authentication guard verifying JWT status via `AuthContext`. Prevents unauthenticated access and displays a loading state during session restoration.
5. **`StatCard.jsx`**: Clean reusable metric card rendering key figures, trend indicators, and colored icons.
6. **`PostCard.jsx`**: Social media post presentation component featuring platform badges, cover image previews, engagement meters (likes, comments, shares), and edit/delete actions.
7. **`PostModal.jsx`**: Multi-purpose modal for both post creation and editing; includes title, caption, platform, content format, publication status, date picker, and quick preset image selectors.
8. **`DeleteConfirmModal.jsx`**: Safe modal confirmation dialog to prevent accidental deletion of posts or platform connections.

### List of React Hooks Used
| Hook | Purpose in CreatorHub |
|---|---|
| **`useState`** | Manages local component state: form inputs, filter selections, active modals, and data arrays. |
| **`useEffect`** | Triggers asynchronous data fetching on initial page mount and whenever search or filter parameters change (with debounce). |
| **`useContext`** | Consumes `AuthContext` to access user credentials, authentication status, login, register, and logout methods. |
| **`useNavigate`** | Programmatically navigates users across routes (e.g., redirecting to `/` on login or to `/login` on logout). |
| **`useSearchParams`** | Reads and synchronizes URL query parameters for search terms across the Navbar and Content page. |

---

## 15. Authentication Flow & CRUD Operation Walkthrough

### Authentication Flow
1. **User Sign Up**: User enters Full Name, Email, Password, and Password Confirmation on `/register`.
2. **Schema-Level bcrypt Hashing**: `User` Mongoose schema uses a `pre('save')` hook with `bcryptjs` (`genSalt(10)`) to automatically hash passwords before writing to MongoDB. Password comparison uses `user.matchPassword()`.
3. **Starter Seeding**: On successful registration, starter sample platforms and scheduled posts are automatically inserted for creator accounts so the dashboard is immediately populated.
4. **Dual-Token JWT Generation (Access + Refresh)**: Backend issues a short-lived **Access Token** (`15m`, signed with `JWT_SECRET`) and a long-lived **Refresh Token** (`7d`, signed with `JWT_REFRESH_SECRET`). A SHA-256 hash of the refresh token is saved in MongoDB for revocation & rotation.
5. **Rate Limiting Protection**: `express-rate-limit` protects `/api/*` (100 req / 15 min) and strictly throttles `/api/auth/login`, `/api/auth/register`, and `/api/auth/refresh` (20 req / 15 min) to mitigate brute-force attacks.
6. **Silent Token Refresh on Client**: Frontend `fetchAPI` automatically intercepts `401 Unauthorized` responses from expired access tokens, calls `POST /api/auth/refresh` to rotate tokens seamlessly, and retries the failed request without logging out the user.
7. **Logout & Revocation**: Calling `POST /api/auth/logout` removes the refresh token hash from MongoDB so it cannot be reused.

### CRUD Operations Flow
- **Create (POST)**: User clicks "Create New Post", inputs details into `PostModal`, and submits. The request sends a `POST /api/posts` containing `userId` extracted from the verified JWT.
- **Read (GET)**: The Content page issues `GET /api/posts` with query parameters. The MongoDB query matches `{ userId: req.user._id }` ensuring strict tenant privacy.
- **Update (PUT)**: User clicks the Edit icon on any `PostCard`. `PostModal` populates with existing values. Submitting sends `PUT /api/posts/:id`. The backend verifies that `post.userId === req.user._id` before saving changes.
- **Delete (DELETE)**: User clicks the Delete icon. `DeleteConfirmModal` asks for confirmation. On confirm, `DELETE /api/posts/:id` is called, verifying ownership before calling `post.deleteOne()`.

---

## 16. MCA Viva Examination Questions & Answers

**Q1: Why did you choose MongoDB instead of a relational database like MySQL?**  
*Answer*: Social media posts have variable attributes (e.g., varying caption lengths, optional image URLs, platform-specific metadata, and scheduled dates). MongoDB’s flexible BSON document model allows easy schema evolution without complex migration scripts, while Mongoose provides schema validation and type safety.

**Q2: How does the application ensure user data privacy?**  
*Answer*: Authentication middleware verifies the JWT token on every protected endpoint and attaches the authenticated user object to `req.user`. Every database query in our controllers explicitly filters by `userId: req.user._id`. Users cannot query, modify, or delete another creator's posts or platforms.

**Q3: How are passwords secured in the database?**  
*Answer*: Passwords are never stored in plain text. We utilize `bcryptjs` with 10 salt rounds. Salted hashing prevents rainbow table attacks. During login, `bcrypt.compare()` compares the plain text input with the stored hash.

**Q4: What is the purpose of React Context API in this project?**  
*Answer*: The Context API provides global state management for user authentication (`user`, `token`, `login`, `logout`) without prop-drilling through every nested component. It avoids the overhead and complexity of Redux for this application.

**Q5: Why is Recharts used for the analytics charts?**  
*Answer*: Recharts is built specifically for React with declarative SVG components (`<AreaChart>`, `<BarChart>`, `<PieChart>`). It is lightweight, fully responsive, and doesn't manipulate the DOM directly like legacy chart libraries.

---

## 17. Future Enhancements

1. **OAuth 2.0 Integration**: Connect official Meta Graph API and YouTube Data API v3 for live automated posting and follower sync.
2. **AI Caption Assistant**: Integrate Gemini API or OpenAI API to suggest catchy post captions, hashtags, and optimal posting times.
3. **Direct Media Uploads**: Implement Cloudinary or AWS S3 direct image/video file uploads with drag-and-drop.
4. **Team Collaboration**: Add role-based access control (Admin, Social Media Manager, Reviewer) for creator agencies.
5. **Automated Publishing Cron Job**: Use `node-cron` to automatically flip scheduled posts to 'Published' status when their scheduled time arrives.

---

## 18. Cloud Deployment & Docker Containerization (CA3 Enhancements)

Detailed step-by-step instructions are available in **[DEPLOYMENT.md](./DEPLOYMENT.md)**:
- **Backend Deployment (Render)**: Configured via root `render.yaml` with `GET /api/health` health-check endpoint, proxy trust (`trust proxy`), and CORS origin whitelisting.
- **Frontend Deployment (Vercel)**: Configured via `frontend/vercel.json` with SPA route rewrites for React Router and security headers.
- **Docker Containerization**: Includes `backend/Dockerfile`, multi-stage `frontend/Dockerfile` (Vite build + Nginx), `frontend/nginx.conf`, and root `docker-compose.yml` orchestrating MongoDB 7, Express API, and Nginx frontend.

---

## 19. License

This project is licensed under the **ISC License** for academic and educational evaluation purposes.

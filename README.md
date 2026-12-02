# 🛒 BudgetBuddy Cart — AI-Powered Smart Shopping Cart & Budget Management System

> **BE AIML Mini Project Capstone**  
> An intelligent digital commerce platform engineered to help consumers shop smartly, stay within monthly budgets, and optimize savings using embedded Artificial Intelligence and Machine Learning algorithms.

---

## 🌟 Key Highlights & Innovations

- **Dynamic FakeStoreAPI Integration:** Ingests live catalog products, converted into Indian Rupee (INR, ₹) pricing, with dynamic MRP, discount badges, and rating breakdowns.
- **Real-Time Budget Tracker:** Shoppers set monthly budgets; system calculates live utilization %, remaining balance, and daily discretionary burn rates.
- **70% & 90% Threshold Alert System:** Proactive visual warnings at 70% spend, critical alerts at 90%, and budget-exceeded intervention modals before checkout.
- **Smart Alternative Savings Engine:** Compares items in your cart with high-rated budget counterparts in the same category, offering **1-click alternative swaps** that immediately reduce basket cost!
- **Cosine Similarity Vector Recommender:** Employs 7-dimensional normalized feature vectors across category, price ratio, star rating, and discount ratio to recommend high-utility products.
- **Linear Regression Spend Forecaster (Bonus AIML):** Evaluates daily purchase pace to forecast month-end expenditure and classify financial risk into **Low, Moderate, High, or Critical**.
- **Context-Aware AI Savings Assistant:** Interactive conversational assistant drawer providing instant affordability checks, remaining budget answers, and savings tips.
- **Complete E-Commerce Pipeline:** Search, filters (in-budget only, price slider, rating), cart stepper, wishlist, mock checkout (UPI/Card/NetBanking/COD), order tracking timeline, user profile, and administrative console.
- **1-Click Viva Demo Logins:** Instant 1-click role switcher between **Shopper (Ananya Sharma)** and **Administrator (Admin Evaluator)** designed for flawless viva demonstrations!

---

## 🛠️ Technology Stack

| Layer | Technologies Used |
| :--- | :--- |
| **Frontend** | React 18 (Vite), Tailwind CSS, React Router v6, Axios, Recharts, Lucide Icons, Canvas-Confetti |
| **Backend** | Node.js, Express.js, REST API Architecture |
| **Database** | MongoDB Atlas / Local MongoDB (with Mongoose ORM & Offline Resiliency Fallback) |
| **Authentication** | JSON Web Tokens (JWT), Bcrypt.js Password Hashing, Role-Based Access Control (RBAC) |
| **External API** | FakeStoreAPI (`https://fakestoreapi.com/products`) |
| **State Management** | React Context API (`Auth`, `Budget`, `Cart`, `Wishlist`, `Theme`) |

---

## 📁 Project Directory Structure

```text
Budgetbuddy cart/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection & offline resiliency store
│   ├── controllers/
│   │   ├── adminController.js    # Platform stats, user directory, order statuses
│   │   ├── aiController.js       # Recommendations, smart savings, spend forecasting
│   │   ├── authController.js     # Register, login, profile updates, JWT auth
│   │   ├── budgetController.js   # Monthly budget, category spending, alerts
│   │   ├── cartController.js     # Cart CRUD, tax math, 1-click alternative swaps
│   │   ├── orderController.js    # Order placement, budget deduction, tracking
│   │   ├── productController.js  # Search, filter, sorting, FakeStoreAPI caching
│   │   └── wishlistController.js # Wishlist management & migration to cart
│   ├── middleware/
│   │   ├── auth.js               # JWT verification & role authorization guard
│   │   └── error.js              # Global error handling middleware
│   ├── models/
│   │   ├── Budget.js             # Monthly budget & alert threshold schema
│   │   ├── Cart.js               # User cart & alternative tracking schema
│   │   ├── Order.js              # Order items, tracking timeline, shipping schema
│   │   ├── Product.js            # Enriched product schema with value tags
│   │   ├── User.js               # User credentials, bcrypt pre-save, role schema
│   │   ├── UserActivity.js       # User browsing history for AI personalization
│   │   └── Wishlist.js           # Saved items schema
│   ├── routes/                   # Express REST API routes
│   ├── seeds/
│   │   └── seedData.js           # Database seeder script
│   ├── utils/
│   │   ├── aiEngine.js           # Cosine similarity, linear regression, burn rate
│   │   ├── fakeStoreClient.js    # FakeStoreAPI client with INR pricing & caching
│   │   └── mockStore.js          # Resilient dataset for instant offline viva demo
│   ├── .env                      # Environment configuration
│   ├── .env.example              # Environment template
│   ├── package.json              # Backend dependencies
│   └── server.js                 # Express server entry point
│
├── frontend/
│   ├── public/                   # Static assets & favicon
│   ├── src/
│   │   ├── components/
│   │   │   ├── charts/           # Recharts visual components (Area, Donut, Bar, Line)
│   │   │   └── common/           # Navbar, Footer, BudgetMeter, AlertModal, AiDrawer, ProductCard
│   │   ├── context/              # Auth, Budget, Cart, Wishlist, Theme Contexts
│   │   ├── pages/                # Home, Products, ProductDetail, Cart, Wishlist, Checkout,
│   │   │                         # Confirmation, Orders, BudgetDashboard, Analytics, Profile,
│   │   │                         # AdminDashboard, Login, Register, ForgotPassword
│   │   ├── services/             # Axios API client & fallback dataset
│   │   ├── App.jsx               # React Router & provider mounting
│   │   ├── index.css             # Tailwind directives & glassmorphism utilities
│   │   └── main.jsx              # Application root entry point
│   ├── index.html                # HTML5 entry template
│   ├── package.json              # Frontend dependencies
│   ├── postcss.config.js         # PostCSS configuration
│   ├── tailwind.config.js        # Tailwind CSS custom themes & dark mode
│   └── vite.config.js            # Vite build tool & proxy setup
│
├── docs/
│   ├── PROJECT_REPORT.md         # Full Academic Mini-Project Report & Viva Q&A Guide
│   ├── SRS_DOCUMENT.md           # Complete IEEE 830 Software Requirements Specification
│   └── SYSTEM_DIAGRAMS.md        # Architecture, ER, Use Case & Schema diagrams (Mermaid)
└── README.md                     # Complete project documentation & setup guide
```

---

## ⚡ Quick Start & Setup Guide

### Prerequisites
- **Node.js** (v18.0.0 or higher)
- **npm** (v9.0.0 or higher)
- *Optional:* MongoDB Atlas connection string (The system comes equipped with an **Offline Resiliency Mode** that runs automatically if MongoDB is not present!)

---

### Step 1: Install Backend Dependencies & Start Server
Open a terminal in the project root:
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Start the backend server
npm start
```
> The server will start on `http://localhost:5000`.  
> *Note:* You will see `🚀 BudgetBuddy Server running on port 5000`.

---

### Step 2: Install Frontend Dependencies & Start Dev Client
Open a second terminal in the project root:
```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Launch Vite development server
npm run dev
```
> The React application will start on `http://localhost:5173`. Open your browser and navigate to this URL!

---

### Step 3 (Optional): Seed MongoDB Atlas
If you have configured a live `MONGO_URI` inside `backend/.env`, you can seed the database with initial products, admin credentials, demo users, sample orders, and budgets:
```bash
cd backend
npm run seed
```

---

## 🔑 Demo Credentials (Ready for Viva)

| Role | Email | Password | Monthly Budget | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **Shopper (User)** | `user@budgetbuddy.com` | `user123` | ₹15,000 | Test browsing, budget alerts, cart swaps, and checkout |
| **Administrator** | `admin@budgetbuddy.com` | `admin123` | ₹25,000 | Inspect revenue analytics, user directory, and order status updates |

> **Pro Tip:** In the UI, click the user profile icon in the top right to use the **1-Click Demo Role Switcher** (`Switch to Admin` / `Switch to User`) without typing credentials!

---

## 🧠 AIML Algorithms & Mathematics

### 1. Product Cosine Similarity (Category Recommendations)
$$\text{Sim}(A, B) = \frac{\vec{V}_A \cdot \vec{V}_B}{\|\vec{V}_A\| \|\vec{V}_B\|}$$
- Analyzes normalized feature vectors: `[isMen, isWomen, isJewelery, isElectronics, normPrice, ratingScore, discountRatio]`.

### 2. Multi-Attribute Utility Function (Budget Recommendations)
$$U(p) = \frac{R_p \cdot \left(1 + \frac{S_p}{100}\right)}{\log_{10}(P_p + 10)}$$
- Maximizes product rating and savings ratio relative to price for items strictly within remaining funds.

### 3. Linear Regression Spend Forecasting (Expense Forecaster)
$$\text{Burn Rate } B = \frac{S_t}{t}, \quad \hat{S}_{30} = S_t + B \cdot (30 - t)$$
- Projects month-end spending based on purchase rate and computes the **Budget Risk Index (BRI)**:
  - $\hat{U} \le 75\%$: **LOW RISK (Safe)**
  - $75\% < \hat{U} \le 95\%$: **MODERATE RISK (Manageable)**
  - $95\% < \hat{U} \le 115\%$: **HIGH RISK (Critical threshold imminent)**
  - $\hat{U} > 115\%$: **CRITICAL (Over-budget predicted)**

---

## 🌐 API Endpoints Reference

| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register new user account | Public |
| `POST` | `/api/auth/login` | Authenticate user & return JWT token | Public |
| `GET` | `/api/auth/me` | Fetch logged-in user profile | Authenticated |
| `PUT` | `/api/auth/profile` | Update user profile & budget ceiling | Authenticated |
| `GET` | `/api/products` | Get products with search, filter, and sort | Public |
| `GET` | `/api/products/:id` | Get single product with AI similar items & alternative | Public |
| `GET` | `/api/products/categories/list` | Get distinct categories with counts | Public |
| `GET` | `/api/cart` | Get cart with budget impact analysis | Authenticated |
| `POST` | `/api/cart` | Add product to cart | Authenticated |
| `PUT` | `/api/cart/item` | Update item quantity | Authenticated |
| `DELETE`| `/api/cart/item/:id` | Remove item from cart | Authenticated |
| `POST` | `/api/cart/swap-alternative` | **1-Click swap item with cheaper alternative** | Authenticated |
| `GET` | `/api/wishlist` | Get saved wishlist items | Authenticated |
| `POST` | `/api/wishlist/move-to-cart` | Move wishlist product to cart | Authenticated |
| `GET` | `/api/budget` | Get monthly budget, utilization %, and active alerts | Authenticated |
| `PUT` | `/api/budget/set-limit` | Set or update monthly budget ceiling | Authenticated |
| `GET` | `/api/budget/analytics` | 6-month spending trends, category distributions | Authenticated |
| `GET` | `/api/ai/recommendations` | Get category, cart, and budget recommendations | Authenticated |
| `GET` | `/api/ai/savings-engine` | Analyze cart for potential savings and alternative opportunities | Authenticated |
| `GET` | `/api/ai/forecast` | Linear regression month-end spend forecast & risk indicator | Authenticated |
| `POST` | `/api/ai/assistant` | Conversational AI assistant query answering | Authenticated |
| `POST` | `/api/orders` | Place order with mock gateway & deduct budget | Authenticated |
| `GET` | `/api/orders/my-orders` | Fetch past orders for logged in user | Authenticated |
| `GET` | `/api/admin/stats` | Platform KPIs, monthly revenue, top products | Admin Only |
| `GET` | `/api/admin/users` | Manage user directory | Admin Only |
| `PUT` | `/api/orders/:id/status` | Update order shipment tracking status | Admin Only |

---

## 🎓 Academic Demonstration & Viva Presentation Guide

When demonstrating this project to examiners:
1. **Show the Homepage:** Highlight the live Budget Monitor widget, FakeStoreAPI products with ₹ pricing, and the Best Value tags.
2. **Demonstrate Budget Tracking:** Open the **Budget Dashboard** (`/budget`). Show how the gauge monitors the ₹15,000 monthly allocation, daily burn rate (₹466/day), and threshold alerts.
3. **Show Cart Budget Impact & Smart Swap:**
   - Go to the **Catalog** (`/products`) and add the *Fjallraven Backpack* (₹3,499) to cart.
   - Open the **Cart** (`/cart`). Notice the live Budget Impact Meter showing how much of your balance is used.
   - Click the green **"Swap with Alternative"** button. Point out how the total instantly decreases by ₹2,600!
4. **Trigger Budget Exceeded Modal:**
   - Add several high-value items until cart total > remaining balance.
   - Click **"Proceed to Checkout"**. Show the **Budget Limit Exceeded Modal** that warns of the deficit and suggests alternative items!
5. **Show AI Assistant:** Click the floating **AI Assistant** button in the bottom right. Ask *"Can I afford this cart?"* or *"What is my remaining budget?"* to demonstrate real-time reasoning.
6. **Show AI Analytics & Linear Regression Forecast:** Open the **Analytics Dashboard** (`/analytics`). Point out the **Linear Regression Trend Line**, the 6-month spending Area Chart, and the Category Donut chart.
7. **Demonstrate Admin Panel:** Use the user dropdown to switch to **Admin Evaluator**. Open `/admin` to demonstrate live order status updating and platform sales analytics.

---

## 🚢 Deployment Guide

### Frontend Deployment (Vercel)
1. Push repository to GitHub.
2. Link the repository in [Vercel](https://vercel.com).
3. Set the Root Directory to `frontend`.
4. Add environment variable: `VITE_API_URL=https://your-backend-service.onrender.com`. The frontend API client adds `/api` automatically; a URL that already ends in `/api` is also supported.
5. Deploy!

### Backend Deployment (Render / Railway)
1. In [Render](https://render.com), create a new **Web Service**.
2. Set Root Directory to `backend`.
3. Set Build Command: `npm install`.
4. Set Start Command: `node server.js`.
5. Add Environment Variables:
   - `PORT=5000`
   - `NODE_ENV=production`
   - `MONGO_URI=mongodb+srv://...`
   - `JWT_SECRET=your_super_secret_key`
6. Deploy!

---

## 📄 License & Academic Attribution
Developed as an exemplary academic mini-project for the **BE AIML (Artificial Intelligence & Machine Learning)** degree curriculum. Designed to showcase modern software engineering best practices, machine learning integration, and responsive UX design.

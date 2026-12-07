# SwapLoop — Student Rental Marketplace 🔄

> **"List it. Rent it. Earn from it."**  
> A modern, responsive peer-to-peer campus rental platform built for college students to share equipment, gadgets, textbooks, and gear.

---

## 🚀 Live Demo & Running Servers

- **Frontend Application**: [http://localhost:5173/](http://localhost:5173/)
- **Backend API**: [http://localhost:5000/api](http://localhost:5000/api)
- **Health & DB Status**: [http://localhost:5000/api/health](http://localhost:5000/api/health)

---

## 🍃 Connecting MongoDB Atlas (Just 1 Step!)

The backend and frontend are pre-configured to connect to MongoDB Atlas.

### 1. Open the `.env` file in the `server` directory:
```
server/.env
```

### 2. Paste your MongoDB Atlas URI:
```env
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/swaploop?retryWrites=true&w=majority
PORT=5000
CLIENT_URL=http://localhost:5173
```

### 3. Restart the server or run:
```bash
# In the swaploop directory
npm run server
```
Or to run both frontend and backend concurrently with a single command:
```bash
npm run fullstack
```

> **✨ Automatic Seeding Included:**  
> As soon as MongoDB connects, SwapLoop automatically checks if collections are empty and seeds initial realistic student listings, demo user accounts, and sample orders directly into your cluster!

> **🛡️ Zero-Downtime Hybrid Architecture:**  
> If the MongoDB Atlas URI is not yet configured, the application runs seamlessly in local mode with a top navbar indicator (`🟡 Connect MongoDB`). Once you add the URI, the indicator turns to `🟢 MongoDB Atlas Active`.

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    subgraph Frontend["React 19 + Vite 8 (Port 5173)"]
        UI["Modern Marketplace UI"]
        Ctx["AppContext (Hybrid State Manager)"]
        API_Client["API Service Layer (fetch)"]
        LocalCache["LocalStorage (Resilient Cache)"]
    end

    subgraph Backend["Node.js + Express (Port 5000)"]
        Server["Express REST API"]
        Mongoose["Mongoose ORM"]
        AutoSeed["Auto-Seeder Service"]
    end

    subgraph Database["MongoDB Atlas (Cloud)"]
        CollProducts[("products collection")]
        CollUsers[("users collection")]
        CollBookings[("bookings collection")]
    end

    UI --> Ctx
    Ctx --> API_Client
    Ctx -.->|Offline fallback| LocalCache
    API_Client -->|HTTP / JSON| Server
    Server --> Mongoose
    Mongoose --> Database
    AutoSeed -.->|On First Connect| Database
```

---

## 🌟 Key Features

1. **Dual-Role Campus Accounts (Owner & Renter)**
   - Students can list items to earn money and rent items using the same account.
   - 1-click **Demo Account Switcher** between **Aarav** (Laptop/PS5 owner), **Priya** (DSLR camera owner), and **Rohan** (Engineering/Bicycle owner).

2. **Search & Multi-Filters**
   - Real-time search across titles, descriptions, categories, and campus locations.
   - Filters for Category, Min/Max Price in ₹, Campus Location, and Availability.
   - Instant sorting: Price Low/High, Rating, Newest, Most Popular.

3. **"List an Item" Core Flow**
   - Rich form with title, category, daily rate in ₹, refundable deposit, handover spot, and booking preference.
   - **8 One-Click Sample Photo Presets** for rapid presentation testing.
   - **Live Marketplace Card Preview** updating dynamically as you type.
   - Persists to MongoDB Atlas!

4. **Product Details & Real-Time Price Calculator**
   - Multi-image gallery.
   - Interactive date selection with day steppers.
   - Real-time breakdown: $\text{Rental Subtotal} = \text{Daily Price} \times \text{Days} \times \text{Quantity}$ + Refundable Deposit + 5% platform safety fee.
   - Self-rental guard preventing owners from renting their own items.

5. **Shopping Cart & Wishlist**
   - Change rental duration and quantities directly inside the cart.
   - Synchronized state with badge counters on the navbar.

6. **Checkout & Booking**
   - Handover selection (Campus Meetup, Owner Room, Locker).
   - Student ID & WhatsApp verification.
   - Simulated payment (Demo UPI / Pay on Handover).
   - Confetti celebration upon confirmation with unique booking ID (e.g. `#SWP-84920`).

7. **Owner Dashboard ("Earn Money")**
   - Real-time metrics: Total Earnings, Pending Earnings, Active Listings, Active Rentals, Completed Rentals.
   - Interactive request actions:
     - **Accept / Reject Request**
     - **Mark Handed Over** (transitions to `Active`)
     - **Mark Returned** (transitions to `Completed` & credits owner wallet!)
   - Simulated UPI payout withdrawal.

8. **Renter Dashboard ("My Rentals")**
   - Booking statuses: `Pending`, `Confirmed`, `Active`, `Completed`, `Cancelled`.
   - Cancellation actions and printable demo receipt modal.

9. **Sustainability & Student Savings Calculator**
   - Interactive savings comparison slider (Retail vs. Rental).
   - Environmental metrics (CO₂ emissions prevented, e-waste diverted).
   - FAQ accordion.

---

## 🛠️ REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Health & MongoDB connection status |
| `GET` | `/api/products` | Get products (supports search, category, sort, price) |
| `POST` | `/api/products` | Create new listing |
| `PUT` | `/api/products/:id` | Update listing |
| `DELETE` | `/api/products/:id` | Delete listing |
| `GET` | `/api/users` | Get demo students |
| `POST` | `/api/users` | Register student account |
| `PUT` | `/api/users/:id` | Update student profile |
| `GET` | `/api/bookings` | Get bookings (filter by renterId or ownerId) |
| `POST` | `/api/bookings` | Create rental booking |
| `PATCH` | `/api/bookings/:id/status` | Update booking status (`Active`, `Completed`, etc.) |

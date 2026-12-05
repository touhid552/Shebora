# Shebora (শেবোরা) — Dhaka Home Services Marketplace

Shebora is a full-stack, JavaScript-based home service marketplace developed for Dhaka, Bangladesh. The main goal of this project is to make it easier for customers to find and book home services and connect them with suitable service providers. The platform supports customer, service provider, and administrator roles with separate dashboards and features.

---

## 1. JavaScript-Based Architecture

Shebora is developed using JavaScript (`.js` and `.jsx`) without TypeScript.

- **Backend**: Node.js and Express.js with REST APIs, JWT authentication, password hashing, geolocation, and pricing logic.
- **Frontend**: React components, pages, contexts, and hooks written in JSX.
- **Styling**: Tailwind CSS.
- **Maps**: Leaflet and OpenStreetMap.
- **Charts**: Recharts for the Admin Analytics dashboard.

---

## 2. Three User Roles

### 1. Customer

- **Authentication**: Register and sign in using an authenticated account.
- **Service Discovery**: Browse available services such as AC Repair, Plumbing, Electrical, Home Cleaning, Appliance Repair, and Painting.
- **Interactive Dhaka Map**: Select a service location using map pins or manual neighborhood selection.
- **Booking Workflow**: Choose a service, provide booking details, select a preferred date and time, and view the pricing breakdown in BDT (৳).
- **Booking Tracking**: Follow the six-stage booking process (`Requested` → `Accepted` → `On the Way` → `Arrived` → `In Progress` → `Completed`).
- **Invoices**: View and print booking invoices.
- **Reviews and Complaints**: Submit reviews after completed services and report service-related problems.

### 2. Service Provider (Technician)

- **Registration**: Register with personal information, service categories, experience, and required documents.
- **Account Approval**: Service providers need administrator approval before receiving booking requests.
- **Job Management**: View available job requests, accept eligible bookings, and update booking status.
- **Location and Directions**: View customer locations and use map navigation links.
- **Earnings**: View service earnings and platform commission information.
- **Availability**: Manage working availability and service coverage radius.

### 3. Administrator

- **Admin Dashboard**: View platform information and manage the main activities of the application.
- **Admin Analytics Dashboard**: View booking statistics, daily booking trends, revenue information, platform commission, service category statistics, provider approval status, and complaint status.
- **Provider Management**: Review submitted provider information and approve or reject provider accounts.
- **Complaint Management**: View customer complaints, manage their status, and handle reported problems.
- **User Management**: View and manage customer and service provider accounts.
- **Booking Management**: Monitor booking information and service activities.

---

## 3. Admin Analytics Dashboard

The Admin Analytics dashboard was added to provide a better overview of Shebora's platform activities.

The dashboard includes:

1. Booking statistics based on booking status.
2. Booking trends for the latest 14 days.
3. Daily revenue and platform commission information.
4. Booking statistics by service category.
5. Provider approval statistics, including approved and pending providers.
6. Complaint statistics based on complaint status.

The analytics information is retrieved through a protected administrator API. The dashboard uses Recharts to display the information through charts and visual summaries.

---

## 4. Interactive Map and Geolocation System

- **Default Location**: Dhaka, Bangladesh (`23.8103° N, 90.4125° E`).
- **Map Technology**: Leaflet with OpenStreetMap.
- **Service Areas**: Gulshan, Banani, Dhanmondi, Uttara, Mirpur, Mohammadpur, Bashundhara, Baridhara, Badda, Motijheel, Tejgaon, Lalbagh, Khilgaon, and Malibagh.
- **Main Features**:
  1. Interactive map for selecting customer service locations.
  2. Browser geolocation support to find nearby services.
  3. Manual neighborhood and address selection.
  4. Neighborhood matching using `getClosestNeighborhood`.
  5. Distance calculation using the Haversine formula.
  6. Provider matching based on service category, approval status, availability, and service coverage.

---

## 5. Technology Stack

| Area | Technologies |
|---|---|
| Frontend | React, JavaScript, JSX |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| Authentication | JWT, bcryptjs |
| API | REST API |
| Map | Leaflet, OpenStreetMap |
| Charts | Recharts |
| Testing | Node.js Test Runner |
| Version Control | Git and GitHub |

---

## 6. Quick Start and Local Development

### Prerequisites

- Node.js 18 or later
- npm 9 or later

### Installation and Commands

```bash
# 1. Install dependencies
npm install

# 2. Run automated tests
npm test

# 3. Start the development server
npm run dev

# 4. Create production build
npm run build

# 5. Start the application
npm start
```

The application uses port 3000 for local development.

---

## 7. Demo Accounts

The project includes seeded demo accounts for testing the different user roles.

- **Customer**: `customer@shebora.bd`
- **Technician**: `provider@shebora.bd`
- **Administrator**: `admin@shebora.bd`

For security, demo passwords are not published in this README.

---

## 8. Testing and Current Project Status

Automated tests are included to check important application functionality.

The tests cover:

- Booking price calculation.
- Booking status progression.
- Geolocation and distance calculation.
- Provider matching and approval requirements.
- Booking assignment.
- Admin analytics calculations and responses.

**Latest local test result:** 11 tests passed, 0 failed.

**Production build:** Successfully completed. A bundle-size warning remains and can be optimized in future development.

---

## 9. Payment System

- **Cash on Service (COD)**: The current project supports cash payment after service completion.
- **Online Payment**: Integration with payment providers such as SSLCommerz or bKash can be considered for future development. A live payment gateway is not currently implemented.

---

## 10. Current Limitations and Future Improvements

Some features are planned for future development.

- Integration with a persistent database such as MongoDB or PostgreSQL.
- Dedicated storage for uploaded images and documents.
- Live online payment gateway integration.
- Push notifications and real-time communication.
- Further security, performance, and load testing.
- Expansion of Shebora services to more districts and upazilas across Bangladesh.

---

## 11. Project Repository and Live Application

- **GitHub Repository**: https://github.com/touhid552/Shebora
- **Live Application**: https://shebora.onrender.com/

Shebora is an individual academic project developed as part of the MSc in Software Engineering program.

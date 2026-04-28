# 🇰🇼 Kuwait Equipment Marketplace MVP

A specialized marketplace platform designed for the Kuwaiti market, allowing users to list, sell, and rent heavy machinery and construction equipment. This MVP features a high-performance **FastAPI** backend and a modern **React** frontend.

---

## 🚀 Features

-   **Secure Authentication**: Implementation of OAuth2 with password hashing (Bcrypt) and JWT tokens.
-   **Dynamic Listings**: Support for dual-mode listings (Sale or Rent).
-   **Flexible Rental Pricing**: Granular pricing models for daily, weekly, and monthly rental periods.
-   **Booking Engine**: Integrated system to manage rental durations and total price calculations.
-   **Localized Search**: Architecture prepared for Kuwait-specific location tagging and filtering.

## 🛠 Tech Stack

### Backend (Python)
-   **Framework**: [FastAPI](https://fastapi.tiangolo.com/) - High performance, easy to learn, fast to code.
-   **Database & ORM**: [SQLAlchemy](https://www.sqlalchemy.org/) with SQLite for rapid development.
-   **Data Validation**: [Pydantic](https://docs.pydantic.dev/) for strict type checking and serialization.
-   **Security**: [Passlib](https://passlib.readthedocs.io/) and [Python-Jose](https://python-jose.readthedocs.io/) for JWT handling.

### Frontend (JavaScript)
-   **Framework**: [React](https://reactjs.org/)
-   **Styling**: PostCSS with Autoprefixer for cross-browser compatibility.

---

## 📦 Getting Started

### 1. Prerequisites
-   Python 3.9+
-   Node.js (v16+) & npm

### 2. Backend Installation
From the project root:
```bash
# Install Python dependencies
pip install -r requirements.txt

# Start the FastAPI server
uvicorn app.main:app --reload
```
*API documentation is available at:* `http://127.0.0.1:8000/docs`

### 3. Frontend Installation
From the `frontend` directory:
```bash
# Install JS dependencies
npm install

# Start the React development server
npm start
```

---

## 🗺 Roadmap
-   [ ] **PostgreSQL Migration**: Move from SQLite to PostgreSQL for production readiness.
-   [ ] **Image Uploads**: Integration with AWS S3 for equipment photos.
-   [ ] **Payment Integration**: Support for local payment gateways like KNET.
-   [ ] **Map View**: Interactive map for equipment location discovery in Kuwait.

## 📄 License
MIT

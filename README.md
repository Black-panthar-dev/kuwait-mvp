# Kuwait Equipment Marketplace MVP

A specialized marketplace platform for listing, selling, and renting equipment in Kuwait. This project features a robust FastAPI backend and a React frontend.

## Features

- **User Authentication**: Secure registration and login using JWT (JSON Web Tokens) and password hashing with Bcrypt.
- **Equipment Listings**: Support for both Sales and Rentals with flexible pricing (daily, weekly, monthly).
- **Booking System**: Real-time availability management and booking for rental equipment.
- **Location Based**: Designed for the Kuwaiti market with location tagging.

## Tech Stack

### Backend
- **Framework**: [FastAPI](https://fastapi.tiangolo.com/)
- **ORM**: [SQLAlchemy](https://www.sqlalchemy.org/)
- **Database**: SQLite (Development)
- **Validation**: Pydantic
- **Security**: Passlib (Bcrypt) & Python-Jose (JWT)

### Frontend
- **Framework**: React
- **Tooling**: PostCSS / Autoprefixer

## Getting Started

### Prerequisites
- Python 3.9+
- Node.js & npm

### Backend Setup
1. Navigate to the root directory.
2. Install dependencies:
   ```bash
   pip install fastapi uvicorn sqlalchemy passlib[bcrypt] python-jose[cryptography] python-multipart
   ```
3. Run the server:
   ```bash
   uvicorn app.main:app --reload
   ```
   The API will be available at `http://127.0.0.1:8000`.
   Access the interactive docs at `http://127.0.0.1:8000/docs`.

### Frontend Setup
1. Navigate to the `frontend` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm start
   ```

## License
MIT
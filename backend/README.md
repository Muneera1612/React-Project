# HotelFinder – Hotel List Page (CRUD)

One paragraph: what the app does.

## Tech stack
- Frontend: React (Vite), Redux Toolkit, React Router, React Helmet Async, Leaflet, Axios
- Backend: Node.js, Express, PostgreSQL (native SQL with `pg`), Multer, express-validator

## Features
- Add / edit / delete hotels with image upload and validation
- Card-based list, search by title, price range filter, pagination
- Detail page with map (Leaflet + Geolocation)
- Dynamic meta tags (SEO), alt text on images, responsive layout

## Project structure
(short tree of frontend/src and backend/src)

## Setup
### 1. Database
1. Install PostgreSQL and create a database named `hotel_db`.
2. Run `backend/src/sql/schema.sql`, then `backend/src/sql/seed.sql` (optional sample data).

### 2. Backend
cd backend
npm install
copy .env.example to .env and fill in your values
npm run dev        # http://localhost:5000

### 3. Frontend
cd frontend
npm install
copy .env.example to .env
npm run dev        # http://localhost:5173

## API
| Method | Endpoint | Description |
|---|---|---|
| GET | /api/hotels?title=&minPrice=&maxPrice=&offset=&limit= | List with filters and pagination |
| GET | /api/hotels/:id | One hotel |
| POST | /api/hotels | Create (multipart/form-data, image required) |
| PUT | /api/hotels/:id | Update (image optional) |
| DELETE | /api/hotels/:id | Delete hotel and its image |

Fields: title, description, latitude, longitude, price, image.

## Notes
- Images are stored in `backend/uploads` and served from `/uploads`.
- Validation runs on both frontend and backend.
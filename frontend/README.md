# Hotel Finser:Frontend

A Single Page Application to manage hotels:add,edit,delete,search,filter by  price,paginate and view a hotel's location on a map.

#Tech stack
React, Redux Toolkit, React Router, React Helmet(async), Leaflet(OpenStreetMap) Axios, plain CSS(responsive).

##Features
- Reusable Add/Edit form with validation and image preview
- Card-based list  with search(debounced), price filter, and pagination
- Edit and Delete(with confirm dialog and success popup)
- Detail page with map and the visitor's location(Geolocation API)
- Dynamic SEO meta tags(React Helmet) and alt text on all images
- Responsive layout for desktop and mobile

##Setup
```bash
npm install
npm run dev
```
Open the address printed in the terminal

##Project structure
src/
  app/store.js              Redux store
  features/hotels/          hotelSlice.js (state + async thunks)
  services/hotelApi.js      Data layer (currently a mock API)
  hooks/useDebounce.js      Custom hook
  utils/                    helpers.js, validation.js
  components/               HotelCard, HotelForm, Pagination, FilterSidebar,
                            Modals, MapView, Header, Footer
  pages/                    HotelList, HotelFormPage, HotelDetail, NotFound

  ##Data layer
  All data access goes through `src/services/hotelApi.js` .  It currently uses an in-memory mock (data resets on refresh). The Express + PostgreSQL backend will replace this file only; components and Redux code stay unchanged.

  ## API contract expected from the backend
- GET    /api/hotels?title=&minPrice=&maxPrice=&offset=&limit=  ->  { data: [...], total: N }
- GET    /api/hotels/:id                                         ->  hotel
- POST   /api/hotels      (multipart: image, title, description, latitude, longitude, price)
- PUT    /api/hotels/:id  (same fields; image optional)
- DELETE /api/hotels/:id
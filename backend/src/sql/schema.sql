CREATE TABLE IF NOT EXISTS hotels(
    id SERIAL PRIMARY KEY,
    title VARCHAR(150)NOT NULL,
    description TEXT NOT NULL,
    image_path VARCHAR(255) NOT NULL,
    latitude NUMERIC(9,6) NOT NULL CHECK(latitude BETWEEN -90 AND 90),
    longitude nUMERIC(9,6) NOT NULL CHECK (longitude BETWEEN -180 AND 180),
    price NUMERIC(10,2) NOT NULL CHECK(price>0),
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

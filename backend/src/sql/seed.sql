--Sample data for testing .Run it only on a fresh database:
--it clears the table first.
TRUNCATE TABBLE hotels RESTART IDENTITY;
INSERT INTO hotels (title, description, image_path, latitude, longitude, price) VALUES
('Taj Lake Palace', 'Comfortable rooms, friendly staff and easy access to local attractions. Free Wi-Fi and breakfast included.', 'https://picsum.photos/seed/hotel1/600/400', 24.5764, 73.6803, 28450),
('Marine Drive Residency', 'Comfortable rooms, friendly staff and easy access to local attractions. Free Wi-Fi and breakfast included.', 'https://picsum.photos/seed/hotel2/600/400', 18.9442, 72.8238, 9800),
('Pink City Haveli', 'Comfortable rooms, friendly staff and easy access to local attractions. Free Wi-Fi and breakfast included.', 'https://picsum.photos/seed/hotel3/600/400', 26.9124, 75.7873, 6200),
('Backwater Bliss Resort', 'Comfortable rooms, friendly staff and easy access to local attractions. Free Wi-Fi and breakfast included.', 'https://picsum.photos/seed/hotel4/600/400', 9.9312, 76.2673, 12500),
('Himalayan View Lodge', 'Comfortable rooms, friendly staff and easy access to local attractions. Free Wi-Fi and breakfast included.', 'https://picsum.photos/seed/hotel5/600/400', 32.2432, 77.1892, 4800),
('Goa Sunset Beach Hotel', 'Comfortable rooms, friendly staff and easy access to local attractions. Free Wi-Fi and breakfast included.', 'https://picsum.photos/seed/hotel6/600/400', 15.2993, 74.1240, 7600),
('Heritage Grand Delhi', 'Comfortable rooms, friendly staff and easy access to local attractions. Free Wi-Fi and breakfast included.', 'https://picsum.photos/seed/hotel7/600/400', 28.6139, 77.2090, 15400),
('Cubbon Park Suites', 'Comfortable rooms, friendly staff and easy access to local attractions. Free Wi-Fi and breakfast included.', 'https://picsum.photos/seed/hotel8/600/400', 12.9763, 77.5929, 8900),
('Charminar Boutique Inn', 'Comfortable rooms, friendly staff and easy access to local attractions. Free Wi-Fi and breakfast included.', 'https://picsum.photos/seed/hotel9/600/400', 17.3616, 78.4747, 3900),
('Ganges Riverside Stay', 'Comfortable rooms, friendly staff and easy access to local attractions. Free Wi-Fi and breakfast included.', 'https://picsum.photos/seed/hotel10/600/400', 25.3176, 82.9739, 3200),
('Munnar Tea Estate Villa', 'Comfortable rooms, friendly staff and easy access to local attractions. Free Wi-Fi and breakfast included.', 'https://picsum.photos/seed/hotel11/600/400', 10.0889, 77.0595, 11200),
('Udaipur Lakeview Inn', 'Comfortable rooms, friendly staff and easy access to local attractions. Free Wi-Fi and breakfast included.', 'https://picsum.photos/seed/hotel12/600/400', 24.5854, 73.7125, 7100);
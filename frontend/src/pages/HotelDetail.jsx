import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import { fetchHotel, clearSelected } from '../features/hotels/hotelSlice';
import { formatPrice, truncate } from '../utils/helpers';
import MapView from '../components/MapView';
import{Helmet}from 'react-helmet-async';

function HotelDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { selected: hotel, detailError } = useSelector((state) => state.hotels);

  useEffect(() => {
    dispatch(fetchHotel(id));
    return () => {
      dispatch(clearSelected());
    };
  }, [dispatch, id]);

  if (detailError) {
    return (
      <main className="container">
        <h1>Hotel not found</h1>
        <p className="error-text">{detailError}</p>
        <Link to="/" className="btn btn-primary">
          Back to hotels
        </Link>
      </main>
    );
  }

  if (!hotel) {
    return (
      <main className="container">
        <p>Loading hotel...</p>
      </main>
    );
  }

  return (
    <main className="container">
      <Helmet>
        <title>{`${hotel.title} | HOtel Finder`}</title>
        <meta name="description" content={truncate(hotel.description,155)}></meta>
        <meta property="og:title" content={hotel.title}></meta>
        <meta property="og:description" content={truncate(hotel.description,155)}></meta>
        <meta property="og:type" content="article"></meta>
        {hotel.imageUrl.startsWith('http')&& (<meta property="og:image" content={hotel.imageUrl}></meta>
      )}
      </Helmet>
      <nav aria-label="Breadcrumb" className="breadcrumb">
        <Link to="/">Hotels</Link> / <span>{hotel.title}</span>
      </nav>

      <article className="detail">
        <img
          className="detail__image"
          src={hotel.imageUrl}
          alt={`${hotel.title} hotel`}
        />

        <div className="detail__info">
          <h1>{hotel.title}</h1>
          <p className="detail__price">
            {formatPrice(hotel.price)} <span>per night</span>
          </p>

          <h2>About this hotel</h2>
          <p className="detail__description">{hotel.description}</p>

          <dl className="detail__facts">
            <div>
              <dt>Latitude</dt>
              <dd>{hotel.latitude}</dd>
            </div>
            <div>
              <dt>Longitude</dt>
              <dd>{hotel.longitude}</dd>
            </div>
          </dl>

          <div className="detail__actions">
            <Link to={`/hotels/${hotel.id}/edit`} className="btn btn-primary">
              Edit hotel
            </Link>
            <Link to="/" className="btn btn-outline">
              Back to list
            </Link>
          </div>
        </div>
      </article>
      <MapView latitude={hotel.latitude}
      longitude={hotel.longitude}
      title={hotel.title}>
      </MapView>
    </main>
  );
}

export default HotelDetail;
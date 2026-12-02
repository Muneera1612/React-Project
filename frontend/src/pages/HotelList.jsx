import { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import {
  fetchHotels,
  deleteHotel,
  PAGE_SIZE,
} from '../features/hotels/hotelSlice';
import HotelCard from '../components/HotelCard';
import Pagination from '../components/Pagination';
import FilterSidebar from '../components/FilterSidebar';
import { ConfirmModal, SuccessPopup } from '../components/Modals';
import useDebounce from '../hooks/useDebounce';
import{Helmet}from 'react-helmet-async';

function HotelList() {
  const dispatch = useDispatch();
  const { items, total, loading, error, saving } = useSelector(
    (state) => state.hotels
  );
  const [searchParams, setSearchParams] = useSearchParams();

  const [hotelToDelete, setHotelToDelete] = useState(null);
  const [deletedTitle, setDeletedTitle] = useState('');
  const [deleteError, setDeleteError] = useState('');
  const[showFilters,setShowFilters]=useState(false);

  const title = searchParams.get('q') || '';
  const minPrice = searchParams.get('min') || '';
  const maxPrice = searchParams.get('max') || '';
  const page = Math.max(1, parseInt(searchParams.get('page'), 10) || 1);
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const debouncedTitle = useDebounce(title, 400);

  const loadHotels = useCallback(() => {
    dispatch(
      fetchHotels({ title: debouncedTitle.trim(), minPrice, maxPrice, page })
    );
  }, [dispatch, debouncedTitle, minPrice, maxPrice, page]);

  useEffect(() => {
    loadHotels();
  }, [loadHotels]);

  const updateParams = (changes, options) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(changes).forEach(([key, value]) => {
      if (value === '' || value == null) {
        next.delete(key);
      } else {
        next.set(key, value);
      }
    });
    setSearchParams(next, options);
  };

  const handleSearchChange = (event) => {
    updateParams({ q: event.target.value, page: '' }, { replace: true });
  };

  const handleApplyFilter = (min, max) => {
    updateParams({ min, max, page: '' });
  };

  const handleClearFilter = () => {
    updateParams({ min: '', max: '', page: '' });
  };

  const handlePageChange = (newPage) => {
    updateParams({ page: newPage === 1 ? '' : newPage });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = (hotel) => {
    setDeleteError('');
    setHotelToDelete(hotel);
  };

  const handleConfirmDelete = async () => {
    const result = await dispatch(deleteHotel(hotelToDelete.id));

    if (result.meta.requestStatus === 'fulfilled') {
      setDeletedTitle(hotelToDelete.title);
      setHotelToDelete(null);
      if (items.length === 1 && page > 1) {
        updateParams({ page: page - 1 === 1 ? '' : page - 1 });
      } else {
        loadHotels();
      }
    } else {
      setHotelToDelete(null);
      setDeleteError(result.payload || 'Could not delete the hotel.');
    }
  };

    return (
    <main className="container">
      <Helmet>
        <title>
          {page > 1
            ? `Hotels - Page ${page} | Hotel Finder`
            : 'Hotels | Hotel Finder'}
        </title>
        <meta
          name="description"
          content="Browse, search and filter hotels by name and price range. Find the perfect stay."
        />
        <meta property="og:title" content="Hotels | Hotel Finder" />
        <meta
          property="og:description"
          content="Browse, search and filter hotels by name and price range."
        />
        <meta property="og:type" content="website" />
      </Helmet>

      <h1>Hotels</h1>

      <div className="list-layout">
        <div className="filter-column">
          <button
            type="button"
            className="btn btn-outline filter-toggle"
            onClick={() => setShowFilters((prev) => !prev)}
            aria-expanded={showFilters}
          >
            {showFilters ? 'Hide filters' : 'Show filters'}
          </button>

          <div
            className={
              showFilters ? 'filter-panel filter-panel--open' : 'filter-panel'
            }
          >
            <FilterSidebar
              minPrice={minPrice}
              maxPrice={maxPrice}
              onApply={handleApplyFilter}
              onClear={handleClearFilter}
            />
          </div>
        </div>

        <section aria-label="Hotel results">
          <div className="toolbar">
            <label htmlFor="search" className="sr-only">
              Search hotels by title
            </label>
            <input
              id="search"
              type="search"
              className="search-input"
              placeholder="Search hotels by title..."
              value={title}
              onChange={handleSearchChange}
            />
            <p className="count">
              {loading
                ? 'Searching...'
                : `${total} hotel${total === 1 ? '' : 's'} found`}
            </p>
          </div>

          {deleteError && <p className="error-text">{deleteError}</p>}
          {loading && <p>Loading hotels...</p>}
          {error && <p className="error-text">Error: {error}</p>}

          {!loading && !error && items.length === 0 && (
            <div className="empty-text">
              <p>No hotels found. Try a different search or price range.</p>
              {page > 1 && (
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => handlePageChange(1)}
                >
                  Go to the first page
                </button>
              )}
            </div>
          )}

          {!loading && !error && items.length > 0 && (
            <>
              <div className="card-list">
                {items.map((hotel) => (
                  <HotelCard
                    key={hotel.id}
                    hotel={hotel}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </>
          )}
        </section>
      </div>

      {hotelToDelete && (
        <ConfirmModal
          title="Delete hotel?"
          message={`Are you sure you want to delete "${hotelToDelete.title}"? This cannot be undone.`}
          loading={saving}
          onConfirm={handleConfirmDelete}
          onCancel={() => setHotelToDelete(null)}
        />
      )}

      {deletedTitle && (
        <SuccessPopup
          message={`"${deletedTitle}" was deleted successfully.`}
          onClose={() => setDeletedTitle('')}
        />
      )}
    </main>
  );
}

export default HotelList;
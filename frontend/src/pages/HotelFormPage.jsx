import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import HotelForm from '../components/HotelForm';
import {
  createHotel,
  updateHotel,
  fetchHotel,
  clearSelected,
} from '../features/hotels/hotelSlice';
import{Helmet}from 'react-helmet-async';

function HotelFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selected, detailError, saving } = useSelector((state) => state.hotels);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (isEdit) {
      dispatch(fetchHotel(id));
    }
    return () => {
      dispatch(clearSelected());
    };
  }, [dispatch, id, isEdit]);

  const handleSubmit = async (values) => {
    setSubmitError('');
    const action = isEdit ? updateHotel({ id, values }) : createHotel(values);
    const result = await dispatch(action);

    if (result.meta.requestStatus === 'fulfilled') {
      navigate('/');
    } else {
      setSubmitError(result.payload || 'Could not save the hotel. Please try again.');
    }
  };

  return (
    <main className="container container--narrow">
      <Helmet>
        <title>{`${isEdit ? 'Edit Hotel':'Add New Hotel'} | Hotel Finder`}</title>
        <meta name="description"
        content={
          isEdit
          ? 'Update the details,location and price of a hotel.'
          : 'Add a new hotel with image, description, location and price.'
        }>
        </meta>
        <meta name="robots" content="noindex"></meta>
      </Helmet>
      <h1>{isEdit ? 'Edit Hotel' : 'Add New Hotel'}</h1>

      <div className="panel">
        {submitError && <p className="error-text">{submitError}</p>}
        {isEdit && !selected && !detailError && <p>Loading hotel...</p>}
        {isEdit && detailError && <p className="error-text">{detailError}</p>}

        {(!isEdit || selected) && (
          <HotelForm
            initialValues={isEdit ? selected : undefined}
            isEdit={isEdit}
            submitting={saving}
            onSubmit={handleSubmit}
            onCancel={() => navigate(-1)}
          />
        )}
      </div>
    </main>
  );
}

export default HotelFormPage;
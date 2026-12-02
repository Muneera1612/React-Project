import { useEffect, useState } from "react";
import{validateHotel, MAX_IMAGE_MB} from '../utils/validation';

const emptyValues={
    title:'',
    description:'',
    latitude:'',
    longitude:'',
    price:'',
    image:null,
};
function HotelForm({
    initialValues,
    isEdit=false, 
    onSubmit,
    onCancel,
    submitting=false,
}){
    const[values, setValues]=useState(emptyValues);
    const[touched, setTouched]=useState({});
    const[preview, setPreview]=useState('')

    useEffect(()=>{
        if(initialValues){
            setValues({
                title:initialValues.title,
                description:initialValues.description,
                latitude:initialValues.latitude,
                longitude:initialValues.longitude,
                price:initialValues.price,
                image:null,
            });
            setPreview(initialValues.imageUrl || '');
        }
    }, [initialValues]);
    useEffect(()=>{
        return()=>{
            if(preview && preview.startsWith('blob:')){
                URL.revokeObjectURL(preview);
            }
        };
    },[preview]);
     const hasExistingImage = Boolean(initialValues && initialValues.imageUrl);
  const errors = validateHotel(values, {
    requireImage: !(isEdit && hasExistingImage),
  });

  const showError = (name) => touched[name] && errors[name];

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setTouched((prev) => ({ ...prev, image: true }));
    if (!file){return;} 
    setValues((prev) => ({ ...prev, image: file }));
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setTouched({
      title: true,
      description: true,
      latitude: true,
      longitude: true,
      price: true,
      image: true,
    });
    if (Object.keys(errors).length > 0) {return;}
    onSubmit(values);
  };

  return (
    <form className="hotel-form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="image">Hotel image {!isEdit && '*'}</label>
        <div className="upload-box">
          {preview ? (
            <img
              className="upload-preview"
              src={preview}
              alt={values.title ? `Preview of ${values.title}` : 'Selected hotel preview'}
            />
          ) : (
            <div className="upload-placeholder">No image selected</div>
          )}
          <div className="upload-info">
            <input
              id="image"
              name="image"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileChange}
              aria-invalid={Boolean(showError('image'))}
            />
            <small>
              JPG, PNG or WEBP, up to {MAX_IMAGE_MB} MB.
              {isEdit && ' Leave empty to keep the current image.'}
            </small>
          </div>
        </div>
        {showError('image') && <p className="error-text">{errors.image}</p>}
      </div>

      <div className="field">
        <label htmlFor="title">Title *</label>
        <input
          id="title"
          name="title"
          type="text"
          placeholder="e.g. Taj Lake Palace"
          value={values.title}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={Boolean(showError('title'))}
        />
        {showError('title') && <p className="error-text">{errors.title}</p>}
      </div>

      <div className="field">
        <label htmlFor="description">Description *</label>
        <textarea
          id="description"
          name="description"
          rows="5"
          placeholder="Describe the hotel, its amenities and surroundings"
          value={values.description}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={Boolean(showError('description'))}
        />
        {showError('description') && (
          <p className="error-text">{errors.description}</p>
        )}
      </div>

      <div className="grid-2">
        <div className="field">
          <label htmlFor="latitude">Latitude *</label>
          <input
            id="latitude"
            name="latitude"
            type="number"
            step="any"
            placeholder="e.g. 24.5764"
            value={values.latitude}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(showError('latitude'))}
          />
          {showError('latitude') && (
            <p className="error-text">{errors.latitude}</p>
          )}
        </div>

        <div className="field">
          <label htmlFor="longitude">Longitude *</label>
          <input
            id="longitude"
            name="longitude"
            type="number"
            step="any"
            placeholder="e.g. 73.6803"
            value={values.longitude}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(showError('longitude'))}
          />
          {showError('longitude') && (
            <p className="error-text">{errors.longitude}</p>
          )}
        </div>
      </div>

      <div className="field">
        <label htmlFor="price">Price (₹ per night) *</label>
        <input
          id="price"
          name="price"
          type="number"
          step="0.01"
          placeholder="e.g. 4500"
          value={values.price}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={Boolean(showError('price'))}
        />
        {showError('price') && <p className="error-text">{errors.price}</p>}
      </div>

      <div className="form-actions">
        <button type="button" className="btn btn-outline" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Saving...' : isEdit ? 'Update hotel' : 'Add hotel'}
        </button>
      </div>
    </form>
  );
}
export default HotelForm;
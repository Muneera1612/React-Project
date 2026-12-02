import {useNavigate}from 'react-router-dom';
import{formatPrice, truncate}from '../utils/helpers';
function HotelCard({hotel, onDelete}){
    const navigate=useNavigate();
    const openDetails = () => navigate(`/hotels/${hotel.id}`);
    const handleEdit =(event)=>{
        event.stopPropagation();
        navigate(`/hotels/${hotel.id}/edit`);
    };
    const handleDelete=(event)=>{
        event.stopPropagation();
        onDelete(hotel);
    };
    return(
        <article className="hotel-card" onClick={openDetails}>
        <img className="hotel-card__image"
        src={hotel.imageUrl}
        alt={'${hotel.title}hotel'}
        loading="lazy"
        />
        <div className="hotel-card__body">
            <h3 className ="hotel-card__title">{hotel.title}</h3>
            <p className="hotel-card__desc">{truncate(hotel.description)}</p>
            <p className="hotel-card__geo">Location:{hotel.latitude},{hotel.longitude}</p>
        </div>
        <div className="hotel-card__side">
            <p className="hotel-card__price">
                {formatPrice(hotel.price)}
                <span>per night</span>
            </p>
            <div className="hotel-card__actions">
                <button type="buttom" className="btn btn-primary" onClick={handleEdit}>
                    Edit
                </button> 
                <button type="button" className="btn btn-danger" onClick={handleDelete}>Delete
                </button>
            </div>
        </div>

        </article>
    );
}
export default HotelCard
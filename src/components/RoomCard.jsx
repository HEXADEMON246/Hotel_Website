import { Link } from 'react-router-dom';
import './RoomCard.css';

const RoomCard = ({ image, title, price, description }) => {
  return (
    <article className="room-card">
      <div className="room-card__img">
        <img src={image} alt={title} loading="lazy" />
        <span className="room-card__price">${price} / night</span>
      </div>
      <div className="room-card__body">
        <h3>{title}</h3>
        <p>{description}</p>
        <Link to="/contact" className="btn btn-primary">Book Now</Link>
      </div>
    </article>
  );
};

export default RoomCard;

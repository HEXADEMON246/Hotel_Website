import './FacilityCard.css';

const FacilityCard = ({ image, title, description }) => {
  return (
    <article className="facility-card">
      <div className="facility-card__img">
        <img src={image} alt={title} loading="lazy" />
      </div>
      <div className="facility-card__body">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </article>
  );
};

export default FacilityCard;

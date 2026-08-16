import { FaMapMarkerAlt } from "react-icons/fa";
import Rating from "./Rating";
import "./HotelCard.css";

const HotelCard = ({ hotel }) => {
  const { name, location, rating, price, image } = hotel;

  return (
    <div className="card hotel-card">
      <div className="hotel-card-image">
        <img src={image} alt={name} loading="lazy" />
      </div>
      <div className="hotel-card-body">
        <h3 className="hotel-card-name">{name}</h3>
        <p className="hotel-card-location">
          <FaMapMarkerAlt /> {location}
        </p>
        <div className="hotel-card-footer">
          <Rating value={rating} />
          <span className="hotel-card-price">{price}<small>/malam</small></span>
        </div>
      </div>
    </div>
  );
};

export default HotelCard;

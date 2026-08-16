import { Link } from "react-router-dom";
import { FaMapMarkerAlt } from "react-icons/fa";
import Rating from "./Rating";
import "./DestinationCard.css";

const DestinationCard = ({ destination }) => {
  const { id, name, location, rating, image } = destination;

  return (
    <Link to={`/destination/${id}`} className="card destination-card">
      <div className="destination-card-image">
        <img src={image} alt={name} loading="lazy" />
        <span className="destination-card-badge">Populer</span>
      </div>
      <div className="destination-card-body">
        <h3 className="destination-card-name">{name}</h3>
        <p className="destination-card-location">
          <FaMapMarkerAlt /> {location}
        </p>
        <div className="destination-card-footer">
          <Rating value={rating} />
          <span className="destination-card-explore">Explore →</span>
        </div>
      </div>
    </Link>
  );
};

export default DestinationCard;

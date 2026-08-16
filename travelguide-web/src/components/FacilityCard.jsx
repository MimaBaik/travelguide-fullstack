import { FaParking, FaRestroom, FaStore, FaMosque, FaCamera } from "react-icons/fa";
import "./FacilityCard.css";

const ICONS = {
  "Parkir Area": FaParking,
  "Toilet": FaRestroom,
  "Warung": FaStore,
  "Mushola": FaMosque,
  "Spot Foto": FaCamera,
};

const FacilityCard = ({ label }) => {
  const Icon = ICONS[label] || FaStore;
  return (
    <div className="facility-card">
      <span className="facility-icon">
        <Icon />
      </span>
      <span className="facility-label">{label}</span>
    </div>
  );
};

export default FacilityCard;

import "./CategoryIcon.css";

const CategoryIcon = ({ icon: Icon, label, onClick }) => {
  return (
    <button className="category-icon" onClick={onClick} type="button">
      <span className="category-icon-circle">
        <Icon />
      </span>
      <span className="category-icon-label">{label}</span>
    </button>
  );
};

export default CategoryIcon;

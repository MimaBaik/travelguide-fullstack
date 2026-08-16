import "./FilterPills.css";

const FilterPills = ({ options, active, onChange }) => {
  return (
    <div className="filter-pills">
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          className={`filter-pill ${active === opt ? "is-active" : ""}`}
          onClick={() => onChange(opt)}
        >
          {opt}
        </button>
      ))}
    </div>
  );
};

export default FilterPills;

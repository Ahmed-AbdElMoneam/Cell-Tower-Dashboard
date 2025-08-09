import towers_data from "../../data/towers-data";
import type { ITowerFilter } from "../../types/towerFilter";
import { FiltersIcon } from "../../assets/icons/FiltersIcon";

// The functional component params here are used to handle the filtration process
const Filters: React.FC<{
  filters: ITowerFilter;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  onReset: () => void;
}> = ({ filters, onChange, onSubmit, onReset }) => {
  // Select fields options preparation
  const cities = Array.from(new Set(towers_data.map((t) => t.city)));
  const network_types = Array.from(
    new Set(towers_data.map((t) => t.networkType))
  );
  const status = Array.from(new Set(towers_data.map((t) => t.status)));

  return (
    <aside className="filter-side">
      <h3>
        <span>
          <FiltersIcon />
        </span>
        Filters
      </h3>
      <form onSubmit={onSubmit} onReset={onReset}>
        <label>
          <div>Tower Name</div>
          <input
            name="name"
            type="text"
            autoComplete="off"
            placeholder="Search for the tower name..."
            value={filters.name}
            onChange={onChange}
          />
        </label>

        <label>
          <div>City</div>
          <select name="city" value={filters.city} onChange={onChange}>
            <option value="">Select city</option>
            {cities?.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </label>

        <label>
          <div>Network Type</div>
          <select
            name="network_type"
            value={filters.network_type}
            onChange={onChange}
          >
            <option value="">Select Network Type</option>
            {network_types?.map((network_type) => (
              <option key={network_type} value={network_type}>
                {network_type}
              </option>
            ))}
          </select>
        </label>

        <label>
          <div>Status</div>
          <select name="status" value={filters.status} onChange={onChange}>
            <option value="">Select Status</option>
            {status?.map((status_item) => (
              <option key={status_item} value={status_item}>
                {status_item === "active" ? "Active" : "Offline"}
              </option>
            ))}
          </select>
        </label>

        <label>
          <div>Signal Strength</div>
          <input
            name="strength"
            type="number"
            autoComplete="off"
            placeholder="Input Signal Strength..."
            value={filters.strength === undefined ? "" : filters.strength}
            min={1}
            max={5}
            step={1}
            onChange={onChange}
          />
        </label>

        <div className="btns-wrapper">
          <button type="submit">Filter</button>
          <button type="reset">Clear</button>
        </div>
      </form>
    </aside>
  );
};

export default Filters;

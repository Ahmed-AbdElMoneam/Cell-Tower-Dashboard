import { TableIcon } from "../../assets/icons/TableIcon";

const LoadingSpinner: React.FC = () => {
  return (
    <section className="table-section">
      <h3>
        <span>
          <TableIcon />
        </span>
        DataTable
      </h3>
      <div style={{ textAlign: "center", margin: "2rem" }}>
        <span className="loader" /> Loading...
      </div>
    </section>
  );
};

export default LoadingSpinner;

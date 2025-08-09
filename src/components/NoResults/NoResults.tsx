import { TableIcon } from "../../assets/icons/TableIcon";
import NoResultsIcon from "../../assets/no_results.svg";

const NoResults: React.FC = () => {
  return (
    <section className="table-section">
      <h3>
        <span>
          <TableIcon />
        </span>
        DataTable
      </h3>
      <div className="no-results-wrapper">
        <img src={NoResultsIcon} alt="No Results" width={300} />
        <div>
          We couldn't find any towers that match your search. Try changing the
          filters or clearing them to see all available towers.
        </div>
      </div>
    </section>
  );
};

export default NoResults;

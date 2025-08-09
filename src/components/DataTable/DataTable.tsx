import LoadingSpinner from "../LoadingSpinner/LoadingSpinner";
import NoResults from "../NoResults/NoResults";
import { getColorBySignalStrength } from "../../utils/getColor";
import type { ITower } from "../../types/tower";
import { TableIcon } from "../../assets/icons/TableIcon";

const DataTable: React.FC<{ towers: ITower[]; loading: boolean }> = ({
  towers,
  loading,
}) => {
  // Handled the variable states of filtration.
  if (loading) {
    return <LoadingSpinner />;
  }

  if (!towers || towers.length === 0) {
    return <NoResults />;
  }

  return (
    <section className="table-section">
      <h3>
        <span>
          <TableIcon />
        </span>
        DataTable
      </h3>
      <div className="table-wrapper">
        <table role="table" aria-label="Towers Data">
          <thead>
            <tr className="table-header-row">
              <th>Name</th>
              <th>City</th>
              <th>Network Type</th>
              <th>Status</th>
              <th>Signal Strength</th>
            </tr>
          </thead>
          <tbody>
            {towers.map((tower) => (
              <tr key={tower.id}>
                <td>{tower.name}</td>
                <td>{tower.city}</td>
                <td>{tower.networkType}</td>
                <td>
                  <span
                    style={{
                      color: tower.status === "active" ? "#23969a" : "#c52a32",
                    }}
                  >
                    {tower.status === "active" ? "Active" : "Offline"}
                  </span>
                </td>
                <td
                  className="signal-strength"
                  style={{
                    color: getColorBySignalStrength(tower.signalStrength),
                  }}
                >
                  {"󠁯◼".repeat(tower.signalStrength) +
                    "◻".repeat(5 - tower.signalStrength)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default DataTable;

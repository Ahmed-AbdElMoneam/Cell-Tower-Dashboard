import PieChart from "../../charts/PieChart/PieChart";
import towers_data from "../../data/towers-data";
import { StatusIcon } from "../../assets/icons/StatusIcon";

const StatusChart: React.FC = () => {
  // Here, I get the active and offline count out of the towers_data,
  // then I convert it to array of key and value arrays and finally
  // I map over it to get the array of status and value.
  const status_data = Object.entries(
    towers_data.reduce<Record<string, number>>((acc, tower) => {
      acc[tower.status] = (acc[tower.status] || 0) + 1;
      return acc;
    }, {})
  ).map(([status, value]) => ({ status, value }));

  return (
    <section>
      <h3>
        <span>
          <StatusIcon />
        </span>
        Status Chart
      </h3>

      <div className="chart-caption pie-chart-caption">
        The Below Chart Shows Active Vs Offline Status Distribution.
      </div>

      <PieChart data={status_data} />
    </section>
  );
};

export default StatusChart;

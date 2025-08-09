import BarChart from "../../charts/BarChart/BarChart";
import towers_data from "../../data/towers-data";
import { CountIcon } from "../../assets/icons/CountIcon";

const CountChart: React.FC = () => {
  // Here, I get the cities count out of the towers_data,
  // then I convert it to array of key and value arrays and finally
  // I map over it to get the array of city and count.
  const count_data = Object.entries(
    towers_data.reduce<Record<string, number>>((acc, tower) => {
      acc[tower.city] = (acc[tower.city] || 0) + 1;
      return acc;
    }, {})
  ).map(([city, count]) => ({
    city,
    count,
  }));

  return (
    <section>
      <h3>
        <span>
          <CountIcon />
        </span>
        Count Chart
      </h3>

      <div className="chart-caption">
        The Below Chart Shows Towers Count By City.
      </div>

      <BarChart data={count_data} />
    </section>
  );
};

export default CountChart;

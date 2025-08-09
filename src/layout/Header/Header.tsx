import towers_data from "../../data/towers-data";
import HEconLogo from "../../assets/h_econ.svg";
import { ActiveTowersIcon } from "../../assets/icons/ActiveTowersIcon";
import { AverageSignalIcon } from "../../assets/icons/AverageSignalIcon";
import { TotalTowersIcon } from "../../assets/icons/TotalTowersIcon";

const Header: React.FC = () => {
  // Header summary values preparation
  const total_towers = towers_data.length;
  const active_towers = towers_data.filter(
    (tower) => tower.status === "active"
  ).length;
  const averageSignal = (
    towers_data.reduce((sum, tower) => sum + tower.signalStrength, 0) /
    towers_data.length
  ).toFixed(2);

  return (
    <header className="header-wrapper">
      <img className="header-logo" src={HEconLogo} alt="HEcon" />
      <h1>Cell Tower Dashboard</h1>
      <div className="header-sections-wrapper">
        <section>
          <div>Total Towers</div>
          <div className="section-details">
            <div className="section-value">{total_towers}</div>
            <div className="icon-wrapper total-towers">
              <TotalTowersIcon />
            </div>
          </div>
        </section>
        <section>
          <div>Active Towers</div>
          <div className="section-details">
            <div className="section-value">{active_towers}</div>
            <div className="icon-wrapper active-towers">
              <ActiveTowersIcon />
            </div>
          </div>
        </section>
        <section>
          <div>Average Signal</div>
          <div className="section-details">
            <div className="section-value">{averageSignal}</div>
            <div className="icon-wrapper average-signal">
              <AverageSignalIcon />
            </div>
          </div>
        </section>
      </div>
    </header>
  );
};

export default Header;

import { useState } from "react";
import Header from "./layout/Header/Header";
import Filters from "./components/Filters/Filters";
import DataTable from "./components/DataTable/DataTable";
import CountChart from "./components/CountChart/CountChart";
import StatusChart from "./components/StatusChart/StatusChart";
import towers_data from "./data/towers-data";
import Footer from "./layout/Footer/Footer";
import type { ITower } from "./types/tower";
import type { ITowerFilter } from "./types/towerFilter";
import "./styles/global.scss";
import { filterTowers } from "./utils/filterTowers";

function App() {
  const [filters, setFilters] = useState<ITowerFilter>({
    name: "",
    city: "",
    network_type: "",
    status: "",
    strength: undefined,
  });
  const [filteredTowers, setFilteredTowers] = useState<ITower[]>(towers_data);
  const [loading, setLoading] = useState<boolean>(false); // To handle loading state

  const handleFilterChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleFilterSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    // setTimeout here is used to simulate API behavior to give
    // me the opportunity to handle loading state
    setTimeout(() => {
      setFilteredTowers(filterTowers(towers_data, filters));
      setLoading(false);
    }, 500);
  };

  const handleFilterReset = () => {
    setLoading(true);
    // setTimeout here is used to simulate API behavior to give
    // me the opportunity to handle loading state
    setTimeout(() => {
      const resetFilters = {
        name: "",
        city: "",
        network_type: "",
        status: "",
        strength: undefined,
      };
      setFilters(resetFilters);
      setFilteredTowers(filterTowers(towers_data, resetFilters));
      setLoading(false);
    }, 500);
  };

  return (
    <>
      <Header />
      <main className="main-section">
        <div className="data-section">
          <Filters
            filters={filters}
            onChange={handleFilterChange}
            onSubmit={handleFilterSubmit}
            onReset={handleFilterReset}
          />
          <DataTable towers={filteredTowers} loading={loading} />
        </div>
        <div className="charts-section">
          <CountChart />
          <StatusChart />
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;

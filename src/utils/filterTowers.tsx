import type { ITower } from "../types/tower";
import type { ITowerFilter } from "../types/towerFilter";

export function filterTowers(data: ITower[], filters: ITowerFilter): ITower[] {
  return data.filter((t) => {
    return (
      (!filters.name ||
        t.name.toLowerCase().includes(filters.name.toLowerCase())) &&
      (!filters.city || t.city === filters.city) &&
      (!filters.network_type || t.networkType === filters.network_type) &&
      (!filters.status || t.status === filters.status) &&
      (!filters.strength ||
        Number(t.signalStrength) === Number(filters.strength))
    );
  });
}

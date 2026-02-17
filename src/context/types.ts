type Planet = { id: number; title: string };
type Moon = { id: number; planetId: number; title: string };

type SpaceContextType = {
  planets: Planet[];
  getMoons: (planetId: number) => Moon[];
};

export type { Planet, Moon, SpaceContextType };

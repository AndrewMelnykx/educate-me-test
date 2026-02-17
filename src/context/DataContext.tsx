import { createContext } from "react";
import { planets, moons } from "./constants";

import type { SpaceContextType } from "./types";

const SpaceContext = createContext<SpaceContextType | null>(null);

const SpaceContextProvider = ({ children }: { children: React.ReactNode }) => {
  const getMoons = (planetId: number) => moons.filter(moon => moon.planetId === planetId);

  return <SpaceContext.Provider value={{ planets, getMoons }}>{children}</SpaceContext.Provider>;
};

export { SpaceContext, SpaceContextProvider };

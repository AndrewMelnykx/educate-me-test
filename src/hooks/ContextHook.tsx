import { useContext } from "react";
import { SpaceContext } from "../context/DataContext";

export const useSpaceData = () => {
  const context = useContext(SpaceContext);
  if (!context) throw new Error("useData must be used inside DataProvider");
  return context;
};

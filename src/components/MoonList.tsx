import { useSpaceData } from "../hooks/ContextHook";
import Planet from "./Planet";

const PlanetList = () => {
  const { planets } = useSpaceData();

  return (
    <div style={{ marginLeft: "2rem", marginTop: "2rem" }}>
      {planets.map(planet => (
        <Planet key={planet.id} id={planet.id} title={planet.title} />
      ))}
    </div>
  );
};

export default PlanetList;

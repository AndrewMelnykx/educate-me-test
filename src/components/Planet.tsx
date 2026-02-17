import { useState } from "react";
import type { Moon as MoonType } from "../context/types";
import { useSpaceData } from "../hooks/ContextHook";
import Moon from "./Moon";

type PlanetProps = {
  id: number;
  title: string;
};

const Planet = ({ id, title }: PlanetProps) => {
  const { getMoons } = useSpaceData();
  const moons = getMoons(id);

  const [activeMoons, setActiveMoons] = useState<number[]>([]);

  const handleMoonClick = (moon: MoonType) => {
    setActiveMoons(prev =>
      prev.includes(moon.id) ? prev.filter(moonId => moonId !== moon.id) : [...prev, moon.id],
    );
  };

  const clickedCount = activeMoons.length;

  const buildRings = (count: number) => {
    if (count === 0) return "none";

    const rings: string[] = [];

    for (let i = 0; i < count; i++) {
      const gap = (i + 1) * 16;
      const ring = gap + 6;

      rings.push(`0 0 0 ${gap}px white`);
      rings.push(`0 0 0 ${ring}px chocolate`);
    }

    return rings.join(", ");
  };

  return (
    <div style={{ display: "flex", alignItems: "center", marginBottom: "20px" }}>
      <div
        style={{
          position: "relative",
          display: "inline-flex",
          marginTop: clickedCount > 0 ? "5%" : "0",
          marginLeft: clickedCount > 0 ? "5%" : "0",
          marginBottom: clickedCount > 0 ? "4%" : "0",
          marginRight: clickedCount > 0 ? "4%" : "0",
          transition: "margin 0.3s ease",
        }}
      >
        <div
          className="planet"
          style={{
            boxShadow: buildRings(clickedCount),
            transition: "box-shadow 0.3s ease",
          }}
        >
          {title}
        </div>

        {clickedCount > 0 && (
          <span
            style={{
              position: "absolute",
              top: "-8px",
              right: "-8px",
              background: "orange",
              color: "white",
              borderRadius: "50%",
              width: "22px",
              height: "22px",
              fontSize: "12px",
              fontWeight: "bold",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 1,
            }}
          >
            {clickedCount}
          </span>
        )}
      </div>

      {moons.map(moon => (
        <Moon
          key={moon.id}
          title={moon.title}
          isActive={activeMoons.includes(moon.id)}
          onClick={() => handleMoonClick(moon)}
        />
      ))}
    </div>
  );
};

export default Planet;

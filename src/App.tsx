import PlanetList from "./components/MoonList";
import { SpaceContextProvider } from "./context/DataContext";

import "./index.css";

const App = () => {
  return (
    <SpaceContextProvider>
      <PlanetList />
    </SpaceContextProvider>
  );
};

export default App;

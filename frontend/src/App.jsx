import { useState } from "react";
import { searchMedia } from "./services/api";
import Onload from "./pages/Onload";
import Home from "./pages/Home";
import DemoSearch from "./pages/DemoSearch";
import Favourites from "./pages/Favourites";
import Analytics from "./pages/Analytics";
import Help from "./pages/Help";
import { BarChart } from "lucide-react";

function App() {
  const [view, setView] = useState("onload");

  const [results, setResults] = useState([]);

  const [favourites, setFavourites] = useState([]);

  const addToFavourites = (item) => {
    const exists = favourites.find(f => f.trackId === item.trackId);
    if (!exists) {
      setFavourites([...favourites, item]);
    }
  };

  const handleSearch = async (term, media) => {
    const data = await searchMedia(term, media);
    setResults(data.results || []);
  };

  const removeFromFavourites = (index) => {
    const updated = favourites.filter((_, i) => i !== index);
    setFavourites(updated);
  };

  return (
    <>
      {view === "onload" && <Onload setView={setView} />}

      {view === "home" && (
        <Home
          setView={setView}
          addToFavourites={addToFavourites}
        />
      )}
      
     {view === "demosearch" && (
      <DemoSearch setView={setView} addToFavourites={addToFavourites} />
    )}

      {view === "favourites" && (
        <Favourites
          setView={setView}
          favourites={favourites}
          removeFromFavourites={removeFromFavourites}
        />
      )}

      {view === "analytics" && (
        <Analytics setView={ setView } />
      )}

      {view === "help" && (
        <Help setView={ setView } />
      )}
    </>
  );
}

export default App;
import { Search, Heart, HelpCircle, Home } from "lucide-react";

function Onload({ setView }) {
  return (
    <div className="onload">

      <img src="/icon.png" alt="App Icon" className="app-icon" />

      <h1 className="title">iTunes API Web App</h1>

      <p className="subtitle">
        Discover, explore, and manage your music in one place. Browse curated content, 
        search for your favourite artists, and build a personalised collection with ease.
      </p>

      <div className="tiles">

        <div className="tile" onClick={() => setView("demosearch")}>
          <Search size={28} strokeWidth={1.5} />
          <span className="tile-title">Search</span>
          <span className="tile-sub">Find music & media</span>
        </div>

        <div className="tile" onClick={() => setView("home")}>
          <Home size={28} strokeWidth={1.5} />
          <span className="tile-title">Dashboard</span>
          <span className="tile-sub">Explore categories and top picks</span>
        </div>

        <div className="tile" onClick={() => setView("favourites")}>
          <Heart size={28} strokeWidth={1.5} />
          <span className="tile-title">Favourites</span>
          <span className="tile-sub">Saved items & collections</span>
        </div>

        <div className="tile" onClick={() => setView("help")}>
          <HelpCircle size={28} strokeWidth={1.5} />
          <span className="tile-title">Help</span>
          <span className="tile-sub">Learn how to use the app</span>
        </div>
      </div>

      <p className="footer-text">
        Terms & Conditions © 2026 keenosmith j♡
      </p>

    </div>
  );
}

export default Onload;
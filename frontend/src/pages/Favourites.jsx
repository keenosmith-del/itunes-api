import { Heart } from "lucide-react";
import Layout from "../components/Layout";
import background from "/icon.png";
import { useState } from "react";

function Favourites({ setView, favourites, removeFromFavourites }) {
  const [searchTerm, setSearchTerm] = useState("");

  const [activeModal, setActiveModal] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const filteredFavourites =
  searchTerm.trim() === ""
    ? favourites
    : favourites.filter((item) => {
        const term = searchTerm.toLowerCase();

        return (
          item.artistName?.toLowerCase().includes(term) ||
          item.trackName?.toLowerCase().includes(term) ||
          item.collectionName?.toLowerCase().includes(term)
        );
      });   

  return (
    <Layout
      setView={setView}
      active="favourites"
      pageClass="favourites-page"
    >
      
      {/* Background stays page-specific */}
      <img src={background} alt="" className="dashboard-image" />

      <div className="dashboard-title">
        <Heart size={30} />

        <h1>Favourites</h1>
      </div>

      <p className="search-sub">
        Your personal collection of saved tracks and media. 
        Access your favourites anytime, revisit what you love, and manage your curated selection in one place.
      </p>

      <div className="search-container">
        <div className="search-bar">
            <input
              className="search-input"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="search-button">Search</button>
        </div>
    </div>

      {/* results */}
      <div className="divider" />

          <div className="results-header">
            <h2>Your Favourites</h2>

            <span
            style={{
              opacity: 0.5,
              fontSize: "12px"
            }}
          >
            {favourites.length === 0
              ? "No favourites yet..."
              : searchTerm.trim() !== "" && filteredFavourites.length === 0
              ? "No results..."
              : `${filteredFavourites.length} items`}
          </span>
          </div>

          <div className="image-row">
            {filteredFavourites.map((item, index) => (
              
              <div className="media-tile" key={index}>

                <img
                  src={
                    item.artworkUrl100?.replace("100x100", "300x300")
                  }
                />

                <div className="media-overlay">
                  <h3>{item.artistName}</h3>

                  <div className="row-media">
                    <div
                      className="play-button"
                      onClick={() => {
                        setActiveModal({
                          artist: item.artistName || "Sample Artist",
                          title: item.trackName || "Sample Track",
                          description: item.collectionName || "Sample Album",
                          image:
                            item.artworkUrl100?.replace("100x100", "300x300") ||
                            "/tile_1.jpeg"
                        });
                        setIsPlaying(true);
                      }}
                    >
                      ▶
                    </div>

                    <div
                      className="remove-button"
                      onClick={() => removeFromFavourites(index)}
                    >
                      ✖
                    </div>
                  </div>

                  <p>{item.trackName}</p>

                  <div className="home-card-text">
                    {item.collectionName}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {activeModal && (
            <div className="modal-overlay" onClick={() => setActiveModal(null)}>
              <div
                className="modal-content"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="media-tile modal-tile">
                  <img src={activeModal.image} alt={activeModal.title} />

                  <div className="media-overlay">
                    <button
                      className="modal-close"
                      onClick={() => setActiveModal(null)}
                    >
                      ✕
                    </button>

                    <h3>{activeModal.artist}</h3>

                    <div>{activeModal.title}</div>

                    <div className="home-card-text">
                      {activeModal.description}
                    </div>

                    <div className="modal-controls">
                      <button className="play-button">⏮</button>

                      <button
                        className="play-button main-play"
                        onClick={() => setIsPlaying(!isPlaying)}
                      >
                        {isPlaying ? "❚❚" : "▶"}
                      </button>

                      <button className="play-button">⏭</button>
                    </div>

                    <div className="modal-progress">
                      <div
                        className={`modal-progress-fill ${
                          !isPlaying ? "paused" : ""
                        }`}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

    </Layout>
  );
}

export default Favourites;
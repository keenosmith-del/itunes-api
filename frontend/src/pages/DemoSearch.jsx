import { Search } from "lucide-react";
import Layout from "../components/Layout";
import background from "/icon.png";

import { useState } from "react";

import { BASE_URL } from "../services/config";

function DemoSearch({ setView, addToFavourites }) {

  const [searchTerm, setSearchTerm] = useState("");
  const [mediaType, setMediaType] = useState("music");
  const [results, setResults] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  const [activeModal, setActiveModal] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // toast 
  const [showNotif, setShowNotif] = useState(false);

  const handleNotif = (message) => {
    setShowNotif(message);

    setTimeout(() => {
      setShowNotif(false);
    }, 2000);
  };

  const handleSearch = async () => {
      try {
        setHasSearched(true);

        const tokenRes = await fetch(`${BASE_URL}/api/token`);
        const tokenData = await tokenRes.json();

        const res = await fetch(
          `${BASE_URL}/api/search?term=${searchTerm}&media=${mediaType}`,
          {
            headers: {
              Authorization: `Bearer ${tokenData.token}`,
            },
          }
        );

        const data = await res.json();

        console.log("SEARCH RESULTS:", data);
        setResults(data.results || []);

      } catch (err) {
        console.error(err);
      }
    };

  return (
    <Layout
      setView={setView}
      active="demosearch"
      pageClass="demosearch-page"
    >
      
      <img src={background} alt="" className="dashboard-image" />

      {showNotif && (
        <div style={{
          position: "fixed",
          bottom: "30px",
          right: "30px",

          background: "rgba(20, 20, 25, 0.95)",
          color: "#f2f2f7",

          padding: "14px 18px",
          borderRadius: "14px",

          fontSize: "13px",
          letterSpacing: "-0.01em",

          boxShadow: "0 10px 30px rgba(0,0,0,0.6)",

          zIndex: 999999
        }}>
          {showNotif}
        </div>
      )}

      <div className="dashboard-title">
        <Search size={30} />
        <h1>Search</h1>
      </div>

      <p className="search-sub">
        Search and explore your favourite music and media. Find tracks, artists, and collections instantly, 
        then preview and save what you like to build your personal favourites.
      </p>

      <div className="search-container">
        <div className="search-bar">
          <input
              className="search-input"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

          <select
            className="search-input"
            value={mediaType}
            onChange={(e) => setMediaType(e.target.value)}
          >
            <option value="music">Music</option>
            <option value="movie">Movie</option>
            <option value="podcast">Podcast</option>
            <option value="musicVideo">Music Video</option>
            <option value="audiobook">Audiobook</option>
            <option value="tvShow">TV Show</option>
            <option value="software">Software</option>
            <option value="ebook">Ebook</option>
            <option value="all">All</option>
          </select>

          <button className="search-button" onClick={handleSearch}>
            Search
          </button>
        </div>
      </div>

      {/* results */}
      <div className="divider" />

          <div className="results-header">
            <h2>Results</h2>
            <span
              style={{
                opacity: 0.5,
                fontSize: "12px"
              }}
            >
              {!hasSearched
                ? "Search something..."
                : results.length === 0
                ? "0 items"
                : `${results.length} items`}
            </span>
          </div>

          <div className="image-row">
            {results.map((item, index) => (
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
                      className="heart-button"
                      onClick={() => {
                        handleNotif("Added to favourites");
                        addToFavourites(item);
                      }}
                    >
                      ♥
                    </div>

                    <div
                      className="play-button"
                      onClick={() => {
                        setActiveModal({
                          artist: item.artistName || "Sample Artist",
                          title: item.trackName || "Sample Track",
                          description: item.collectionName || "Sample Album",
                          image:
                            item.artworkUrl100?.replace("100x100", "300x300")
                        });
                        setIsPlaying(true);
                      }}
                    >
                      ▶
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

export default DemoSearch;
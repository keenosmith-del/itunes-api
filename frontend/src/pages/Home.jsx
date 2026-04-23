import { LayoutGrid, HomeIcon, Star, Popsicle, AudioLines, Guitar, Disc } from "lucide-react";
import { useState } from "react";
import { useEffect } from "react";

import Layout from "../components/Layout";

function Home({ setView, addToFavourites }) {
  // modal state
  const [activeModal, setActiveModal] = useState(null);

  // more random tile from itunes api
  const [tile1Index, setTile1Index] = useState(0);
  const [tile2Index, setTile2Index] = useState(1);
  const [tile3Index, setTile3Index] = useState(2);
  const [tile4Index, setTile4Index] = useState(3);

  // simulate playing 
  const [isPlaying, setIsPlaying] = useState(true);

  // test notification on heart click
  const [showNotif, setShowNotif] = useState(false);

  const [results, setResults] = useState([]);

  // jwt
  const testSearch = async () => {
    try {
      // 1. Get token
      const tokenRes = await fetch(`${BASE_URL}/api/token`);
      const tokenData = await tokenRes.json();

      const token = tokenData.token;
      console.log("TOKEN:", token);

      // 2. Call your backend search route
      const searchRes = await fetch(
        "http://localhost:5050/api/search?term=drake&media=music",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const searchData = await searchRes.json();

      console.log("SEARCH RESULTS:", searchData);
    } catch (err) {
      console.error("Search error:", err);
    }
  };

  const handleNotif = (message) => {
    setShowNotif(message);

    setTimeout(() => {
      setShowNotif(false);
    }, 2000);
  };

  // test heart click
  console.log("showNotif:", showNotif);
  console.log("RENDERING HOME", showNotif);

  // functtionality test 
  useEffect(() => {
    const fetchData = async () => {
      try {
        const tokenRes = await fetch(`${BASE_URL}/api/token`);
        const tokenData = await tokenRes.json();

        const terms = [
          "pop",
          "rock",
          "hip hop",
          "jazz",
          "edm",
          "rnb",
          "classical",
          "afrobeats"
        ];

        const randomTerm = terms[Math.floor(Math.random() * terms.length)];

        const res = await fetch(
          `http://localhost:5050/api/search?term=${randomTerm}&media=music`,
          {
            headers: {
              Authorization: `Bearer ${tokenData.token}`,
            },
          }
        );

        const data = await res.json();

        setResults(data.results);

          const length = data.results.length;

          setTile1Index(length ? Math.floor(Math.random() * length) : 0);
          setTile2Index(length ? Math.floor(Math.random() * length) : 1);
          setTile3Index(length ? Math.floor(Math.random() * length) : 2);
          setTile4Index(length ? Math.floor(Math.random() * length) : 3);
      } catch (err) {
        console.error(err);
      }
    };

    fetchData();
  }, []);

  // helper to simulate remove tile
   const replaceItem = (index) => {
      setResults((prev) => {
        const updated = [...prev];
        const randomItem = prev[Math.floor(Math.random() * prev.length)];
        updated[index] = randomItem;
        return updated;
      });
    };

  return (
    <>
    <Layout setView={setView} active="home" pageClass="home">
      
      <img src="/icon.png" alt="App Icon" className="app-icon" />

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
        <HomeIcon size={30} />
        <h1>Dashboard</h1>
      </div>

      <p className="dashboard-sub">
        Explore your music space at a glance. Discover curated categories, browse dynamic top picks, and interact with content in real time. 
        Use this dashboard as your central hub to preview, play, and manage the media that matters most to you.
      </p>

      <div className="section-header">
        <LayoutGrid size={18} />
        <span>Categories</span>
      </div>

          <div className="image-row">

            <div className="media-tile">
                <img src="/orange_tile.png" />

                <div className="media-overlay">
                    <Popsicle size={20} />
                    <h3>Pop</h3>

                  {/* modal click */}
                    <div
                      className="play-button"
                      onClick={() => {
                        setActiveModal({
                          title: "Pop",
                          image: "/orange_tile.png",
                          icon: <Popsicle size={20} />
                        });
                        setIsPlaying(true);
                      }}
                    >
                      ▶
                    </div>

                    <p>Curated playlist</p>
                </div>
            </div>

            <div className="media-tile">
                <img src="/blue_tile.png" />

                <div className="media-overlay">
                    <AudioLines size={20} />
                    <h3>Electronic / EDM</h3>

                    {/* modal click */}
                    <div
                      className="play-button"
                      onClick={() => {
                        setActiveModal({
                          title: "Electronic / EDM",
                          image: "/blue_tile.png",
                          icon: <AudioLines size={20} />
                        });
                        setIsPlaying(true);
                      }}
                    >
                      ▶
                    </div>

                    <p>Curated playlist</p>
                </div>
            </div>

              <div className="media-tile">
                <img src="/pink_tile.png" />

                <div className="media-overlay">
                    <Guitar size={20} />
                    <h3>Jazz</h3>

                    {/* modal click */}
                    <div
                      className="play-button"
                      onClick={() => {
                        setActiveModal({
                          title: "Jazz",
                          image: "/pink_tile.png",
                          icon: <Guitar size={20} />
                        });
                        setIsPlaying(true);
                      }}
                    >
                      ▶
                    </div>

                    <p>Curated playlist</p>
                </div>
            </div>

              <div className="media-tile">
                  <img src="/black_tile.png" />

                  <div className="media-overlay">
                      <Disc size={20} />
                      <h3>Deep House</h3>

                      {/* modal click */}
                      <div
                        className="play-button"
                        onClick={() => {
                          setActiveModal({
                            title: "Deep House",
                            image: "/black_tile.png",
                            icon: <Disc size={20} />
                          });
                          setIsPlaying(true);
                        }}
                      >
                        ▶
                      </div>

                      <p>Curated playlist</p>
                  </div>
              </div>

        </div>

        <div className="divider" />

        {/* top picks */}
        <div className="section-header">
          <Star size={18} />
          <span>Top Picks</span>
        </div>

        <div className="image-row">

          <div className="media-tile">
            <img
              src={
                results[tile1Index]?.artworkUrl100?.replace("100x100", "300x300")
              }
            />

            <div className="media-overlay">
              <Star size={20} />
              <div>{results[tile1Index]?.artistName}</div>

              <div className="row-media">
                <div
                  className="heart-button"
                  onClick={() => {
                    handleNotif("Added to favourites");

                    if (results[tile1Index]) {
                      addToFavourites(results[tile1Index]);
                    }

                    // generate new random tile
                    if (results.length > 0) {
                      setTile1Index(Math.floor(Math.random() * results.length));
                    }
                  }}
                >
                  ♥
                </div>

                <div
                  className="play-button"
                  onClick={() => {
                    setActiveModal({
                      artist:
                        results[tile1Index]?.artistName || "Sample Artist",
                      title:
                        results[tile1Index]?.trackName || "Sample Track",
                      description:
                        results[tile1Index]?.collectionName || "Sample Album",
                      image:
                        results[tile1Index]?.artworkUrl100?.replace(
                          "100x100",
                          "300x300"
                        ),
                      icon: <Star size={20} />
                    });
                    setIsPlaying(true);
                  }}
                >
                  ▶
                </div>

                <div
                  className="remove-button"
                  onClick={() => {
                    handleNotif("Removed from suggested");

                    if (results.length > 0) {
                      setTile1Index(Math.floor(Math.random() * results.length));
                    }
                  }}
                >
                  ✖
                </div>
              </div>

              <div>{results[tile1Index]?.trackName}</div>
              <div className="home-card-text">
                {results[tile1Index]?.collectionName}
              </div>
            </div>
          </div>

          <div className="media-tile">
            <img
              src={results[tile2Index]?.artworkUrl100?.replace("100x100", "300x300")}
            />

            <div className="media-overlay">
              <Star size={20} />
              <div>{results[tile2Index]?.artistName}</div>

              <div className="row-media">
                <div
                  className="heart-button"
                  onClick={() => {
                    handleNotif("Added to favourites");

                    if (results[tile2Index]) {
                      addToFavourites(results[tile2Index]);
                    }

                    if (results.length > 0) {
                      setTile2Index(Math.floor(Math.random() * results.length));
                    }
                  }}
                >
                  ♥
                </div>

                <div
                  className="play-button"
                  onClick={() => {
                    setActiveModal({
                      artist: results[tile2Index]?.artistName || "Sample Artist",
                      title: results[tile2Index]?.trackName || "Sample Track",
                      description: results[tile2Index]?.collectionName || "Sample Album",
                      image: results[tile2Index]?.artworkUrl100?.replace("100x100", "300x300"),
                      icon: <Star size={20} />
                    });
                    setIsPlaying(true);
                  }}
                >
                  ▶
                </div>

                <div
                  className="remove-button"
                  onClick={() => {
                    handleNotif("Removed from suggested");
                    if (results.length > 0) {
                      setTile2Index(Math.floor(Math.random() * results.length));
                    }
                  }}
                >
                  ✖
                </div>
              </div>

              <div>{results[tile2Index]?.trackName}</div>
              <div className="home-card-text">
                {results[tile2Index]?.collectionName}
              </div>
            </div>
          </div>

          <div className="media-tile">
            <img
              src={results[tile3Index]?.artworkUrl100?.replace("100x100", "300x300")}
            />

            <div className="media-overlay">
              <Star size={20} />
              <div>{results[tile3Index]?.artistName}</div>

              <div className="row-media">
                <div
                  className="heart-button"
                  onClick={() => {
                    handleNotif("Added to favourites");

                    if (results[tile3Index]) {
                      addToFavourites(results[tile3Index]);
                    }

                    if (results.length > 0) {
                      setTile3Index(Math.floor(Math.random() * results.length));
                    }
                  }}
                >
                  ♥
                </div>

                <div
                  className="play-button"
                  onClick={() => {
                    setActiveModal({
                      artist: results[tile3Index]?.artistName || "Sample Artist",
                      title: results[tile3Index]?.trackName || "Sample Track",
                      description: results[tile3Index]?.collectionName || "Sample Album",
                      image: results[tile3Index]?.artworkUrl100?.replace("100x100", "300x300"),
                      icon: <Star size={20} />
                    });
                    setIsPlaying(true);
                  }}
                >
                  ▶
                </div>

                <div
                  className="remove-button"
                  onClick={() => {
                    handleNotif("Removed from suggested ❌");
                    if (results.length > 0) {
                      setTile3Index(Math.floor(Math.random() * results.length));
                    }
                  }}
                >
                  ✖
                </div>
              </div>

              <div>{results[tile3Index]?.trackName}</div>
              <div className="home-card-text">
                {results[tile3Index]?.collectionName}
              </div>
            </div>
          </div>

          <div className="media-tile">
            <img
              src={results[tile4Index]?.artworkUrl100?.replace("100x100", "300x300")}
            />

            <div className="media-overlay">
              <Star size={20} />
              <div>{results[tile4Index]?.artistName}</div>

              <div className="row-media">
                <div
                  className="heart-button"
                    onClick={() => {
                    handleNotif("Added to favourites");

                    if (results[tile4Index]) {
                      addToFavourites(results[tile4Index]);
                    }

                    if (results.length > 0) {
                      setTile4Index(Math.floor(Math.random() * results.length));
                    }
                  }}
                >
                  ♥
                </div>

                  {/* modal click */}
                  <div
                    className="play-button"
                    onClick={() => {
                      setActiveModal({
                        artist: results[tile4Index]?.artistName || "Sample Artist",
                        title: results[tile4Index]?.trackName || "Sample Track",
                        description: results[tile4Index]?.collectionName || "Sample Album",
                        image: results[tile4Index]?.artworkUrl100?.replace("100x100", "300x300"),
                        icon: <Star size={20} />
                      });
                      setIsPlaying(true);
                    }}
                  >
                    ▶
                  </div>

                <div
                  className="remove-button"
                  onClick={() => {
                    handleNotif("Removed from suggested");
                    if (results.length > 0) {
                      setTile4Index(Math.floor(Math.random() * results.length));
                    }
                  }}
                >
                  ✖
                </div>
              </div>

              <div>{results[tile4Index]?.trackName}</div>
              <div className="home-card-text">
                {results[tile4Index]?.collectionName}
              </div>
            </div>
          </div>

        </div>

    {/* start jsx */}
    {/* modal jsx */}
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

              {activeModal.icon}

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

              {!activeModal.artist && <p>Curated playlist</p>}

            </div>

          </div>
        </div>

      </div>
    )}

    </Layout>
    </>
  );
}

export default Home;
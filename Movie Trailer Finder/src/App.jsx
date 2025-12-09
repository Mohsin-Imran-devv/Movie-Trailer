import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import InputBar from "./Components/InputBar";
import { useEffect, useState } from "react";

function App() {
  const [vid, setVideo] = useState("barbie");
  const [link, setLink] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [movieTitle, setMovieTitle] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (!vid) return;
    
    setLoading(true);
    setError("");
    setLink("");
    
    fetch(`https://api.kinocheck.com/trailers?query=${vid}&limit=1`)
      .then((res) => res.json())
      .then((data) => {
        if (data[0]?.youtube_video_id) {
          setLink(data[0].youtube_video_id);
          setMovieTitle(data[0]?.title || vid);
        } else {
          setLink("");
          setError("No trailer found for this movie");
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Error fetching trailer. Please try again.");
        setLoading(false);
      });
  }, [vid]);

  const handleOpenYouTube = () => {
    if (searchQuery) {
      window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(searchQuery + " official trailer")}`, '_blank');
    } else {
      window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(vid + " official trailer")}`, '_blank');
    }
  };

  return (
    <div className="app-wrapper">
      <div className="main">
        <h1>🎬 Movie Trailer App</h1>
        <p className="subtitle">Search any movie to watch its trailer</p>
        <InputBar setVideo={setVideo} setSearchQuery={setSearchQuery} />
        
        {loading ? (
          <div className="loading-container">
            <div className="spinner-border text-light" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="loading-text">Searching trailer...</p>
          </div>
        ) : link ? (
          <>
            <div className="video-container">
              <iframe
                src={`https://www.youtube.com/embed/${link}?origin=${window.location.origin}`}
                title="YouTube Trailer"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            </div>
            <div className="video-note">
              <p>⚠️ If video shows "unavailable in your country",</p>
              <button onClick={handleOpenYouTube} className="btn-alternate">
                🔗 Watch on YouTube Directly
              </button>
            </div>
          </>
        ) : (
          <div className="no-trailer">
            <span className="no-trailer-icon">🎥</span>
            <p>{error || "No Trailer Found"}</p>
            <p className="no-trailer-hint">Try searching for a different movie</p>
            {vid && (
              <button onClick={handleOpenYouTube} className="btn-alternate" style={{marginTop: '15px'}}>
                🔗 Search on YouTube
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
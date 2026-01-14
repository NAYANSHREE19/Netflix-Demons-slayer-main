import { useState } from "react";
import "./Banner.css";
const Banner = () => {
  const [isInList, setIsInList] = useState(false);
  const handleAddToList = () => {
    setIsInList(!isInList);
  };
  return (
    <div className="banner">
      {/* Background Image */}
      <img
        src="images/demons slayer.jpg"
        alt="Demon Slayer Banner"
        className="banner-image"
      />

      <div className="banner-content">
        <h1 className="banner-title">DEMON SLAYER</h1>

        <div className="banner-info">
          <span className="Rating">⭐⭐⭐⭐⭐</span>
          <span className="match">97%</span>
          <span className="age-rating">TV-14</span>
          <span className="year">2019</span>
          <span className="Quality">HD</span>
        </div>

        <p className="banner-description">
          A family is attacked by demons and only two members survive - Tanjiro
          and his sister Nezuko, who is turning into a demon slowly. Tanjiro
          sets out to become a demon slayer to avenge his family and cure his
          sister.
        </p>
        <div className="banner-buttons">
          <button className="play-button">▶ Play</button>
          <button className="info-button">ℹ More Info</button>
          <button className="list-button" onClick={handleAddToList}>
            {isInList ? "✓ In My List" : "+ My List"}
          </button>
        </div>

        <div className="banner-genres">
          <span className="genre">Action</span>
          <span className="genre">Adventure</span>
          <span className="genre">Drama</span>
          <span className="genre">Fantasy</span>
          <span className="genre">Anime</span>
        </div>
      </div>
    </div>
  );
};

export default Banner;

import { useState } from "react";
import "./Row.css";
const Row = () => {
  const [liked, setLiked] = useState(false);
  const episodes = [
    {
      id: 1,
      title: "Cruelty",
      duration: "23m",
      description:
        "Tanjiro Kamado lives with his family in the mountains. One day, he goes to sell charcoal in town.",
    },
    {
      id: 2,
      title: "Trainer Sakonji Urokodaki",
      duration: "23m",
      description:
        "Tanjiro encounters a demon on his way back home and finds his family slaughtered.",
    },
    {
      id: 3,
      title: "Sabito and Makomo",
      duration: "23m",
      description:
        "Tanjiro begins his training under Urokodaki to become a demon slayer.",
    },
    {
      id: 4,
      title: "Final Selection`",
      duration: "23m",
      description:
        "Tanjiro begins his training under Urokodaki to become a demon slayer.",
    },
    {
      id: 5,
      title: "My Own Steel",
      duration: "23m",
      description:
        "Tanjiro Recevies his Nichirin Blade and sets off to find his sister Nezuko.",
    },
    {
      id: 6,
      title: "Swordsman Accompanying a Demon",
      duration: "23m",
      description:
        "Tanjiro encounters other demons slayers who are suspicious oif Nezuko.",
    },
  ];

  // cast names
  const cast = [
    "Natsuki Hanae",
    "Satomi sato",
    "Hiro Shimono",
    "Yuki Kaji",
    "Ai Kayano",
    "Takahiro Sakurai",
  ];
  const handleLike = () => {
    setLiked(!liked);
  };
  return (
    <div className="row-section">
      <div className="row-container">
        {/* // Episodes section// */}
        <div className="episodes-section">
          <h2>Episodes</h2>
          <div className="episodes-list">
            {episodes.map((episode, index) => (
              <div key={episode.id} className="episode-card">
                <div className="episode-number">{index + 1}</div>
                <div className="episode-thumbnail">
                  <div className="play-icon">▶️</div>
                </div>
                <div className="episode-info">
                  <div className="episode-header">
                    <h3>{episode.title}</h3>
                    <span className="episode-duration">{episode.duration}</span>
                  </div>
                  <p className="episode-description">{episode.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* side info section */}
        <div className="side-info">
          <div className="action-buttons">
            <button
              className={liked ? "action-btn Liked " : "action-btn"}
              onClick={handleLike}
            ></button>
            <button className="action-btn"></button>
          </div>

          <div className="info-box">
            <h4>Cast:</h4>
            <p>{cast.join(",")}</p>
          </div>

          <div className="info-box">
            <h4>Genres:</h4>
            <p>Anime,Action ,Supernatural,Historical</p>
          </div>

          <div className="info-box">
            <h4>This show is:</h4>
            <div className="tags">
              <span className="tag ">Emotional</span>
              <span className="tag ">Exciting</span>
              <span className="tag ">Violent</span>
              <span className="tag ">Suspenseful</span>
            </div>
          </div>
        </div>
      </div>

      {/* {About section} */}
      <div className="about-section">
        <h3>About Demon Slayer</h3>
        <p>
          Set in Taisho-era Japan, Demon Slayer follows Tanjiro Kamado, a
          kind-hearted boy who becomes a demon slayer after his family is
          slaughtered and his younger sister Nezuko is turned into a demon. The
          series combines breathtaking animation, emotional storytelling, and
          intense action sequences that have captivated audiences worldwide.
        </p>

        <div className="meta-info">
          <span>Creator : koyoharu Gotouge</span>
          <span>studio: Ufotable</span>
          <span>original Release:2019</span>
        </div>
      </div>
    </div>
  );
};

export default Row;

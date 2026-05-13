import "./VideoSection.css";

function VideoSection() {
  return (
    <section className="video-section">
      <div className="video-wrapper">
        <div className="video-thumbnail">
          <div className="play-button">&#9654;</div>
        </div>
      </div>

      <div className="video-text">
        <h2>How Planetary Data Helps Us Understand Space</h2>
        <p>
          Planetary science goes beyond images. Comparing <strong>mass</strong>,{" "}
          <strong>diameter</strong>, <strong>gravity</strong>, and{" "}
          <strong>density</strong>, we gain insight into how planets form,
          behave, and interact within the solar system.
        </p>
      </div>
    </section>
  );
}

export default VideoSection;

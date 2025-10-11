import { useState, useEffect } from "react";
import PodcastCard from "./CardComponent.jsx";

 function Grid() {
  const [podcasts, setPodcasts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    fetch("https://podcast-api.netlify.app/")
      .then((res) => {
        if (!res.ok) throw new Error("Network response failed");
        return res.json();
      })
      .then((data) => {
        setPodcasts(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setHasError(true);
        setIsLoading(false);
      });
  }, []);

  if (isLoading) return <p className="Loading-Symbol"></p>;
  if (hasError) return <p style={{ textAlign: "center" }}>Something went wrong while fetching podcasts.</p>;

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
        gap: "20px",
        padding: "20px",
      }}
    >
      {podcasts.map((podcast) => (
        <PodcastCard
          key={podcast.id}
          title={podcast.title}
          image={podcast.image}
          genres={podcast.genres}
          seasons={podcast.seasons}
        />
      ))}
    </div>
  );
}

export default Grid;

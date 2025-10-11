import { useState, useEffect } from "react";
import PodcastCard from "./CardComponent.jsx";


/**
 * Grid component that fetches podcast data from an API
 * and displays it in a responsive grid layout.
 * 
 * @component
 * @example
 * return (
 *   <Grid />
 * )
 */


 function Grid() {
  const [podcasts, setPodcasts] = useState([]);
   /** 
   * Array of podcast objects fetched from the API.
   * @type {Array<Object>}
   */

  const [isLoading, setIsLoading] = useState(true);
  /**
   * Indicates whether the data is currently being loaded.
   * @type {boolean}
   */

  const [hasError, setHasError] = useState(false);
    /**
   * Indicates whether there was an error fetching the data.
   * @type {boolean}
   */

     /**
   * Fetch podcasts from the API once when the component mounts.
   */
   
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
        backgroundColor: "#f2eaf9ff",
      }}
    >
      {podcasts.map((podcast) => (
        <PodcastCard
          key={podcast.id}
          title={podcast.title}
          image={podcast.image}
          genres={podcast.genres}
          seasons={podcast.seasons}
          updated={podcast.updated} 
        />
      ))}
    </div>
  );
}

export default Grid;

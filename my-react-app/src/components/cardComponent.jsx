import { useState, useEffect } from "react";

function PodcastList() {
  const [podcasts, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    fetch("https://podcast-api.netlify.app/")
      .then((res) => {
        if (!res.ok) throw new Error("Network response failed");
        return res.json();
      })
      .then((data) => {
        setUsers(data);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error("Fetch error:", error);
        setHasError(true);
        setIsLoading(false);
      });
  }, []);

  
  if (isLoading) return <p>Loading...</p>;
  if (hasError) return <p>Something went wrong while fetching users.</p>;

  return (
    <div>
      <ul>
        {podcasts.map((podcast) => (
          <li key={podcast.id}>
            <strong>{podcast.title}</strong>
            <p>{podcast.description}</p>
            <img src={podcast.image} alt={podcast.title} width="100" />
            <p>{podcast.genres} </p>
            <p>{podcast.seasons}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PodcastList;
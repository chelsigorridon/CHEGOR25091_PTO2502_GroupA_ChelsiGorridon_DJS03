 function PodcastCard({ title, image, genres, seasons }) {
  return (
    <div className="card">
      <img
        src={image}
        alt={title}
        style={{ width: "100%", borderRadius: "8px" }}
      />
      <h3>{title}</h3>
      <p><strong>Genres: </strong> {genres?.join(", ")}</p>
      <p><strong>Seasons: </strong> {seasons}</p>
    </div>
  );
}

export default PodcastCard
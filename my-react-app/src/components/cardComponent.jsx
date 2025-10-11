 function PodcastCard({ title, image, genres, seasons }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "1rem",
        backgroundColor: "#fff",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <img
        src={image}
        alt={title}
        style={{ width: "100%", borderRadius: "8px" }}
      />
      <h3>{title}</h3>
      <p><strong>Genres:</strong> {genres?.join(", ")}</p>
      <p><strong>Seasons:</strong> {seasons}</p>
    </div>
  );
}

export default PodcastCard
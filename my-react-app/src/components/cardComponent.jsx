 import {DateUtility} from "../utils/dateFormat.js"
 
 function PodcastCard({ title, image, genres, seasons, updated }) {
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
      {updated && <p> Updated: {DateUtility(updated)}</p>}
    </div>
  );
}

export default PodcastCard
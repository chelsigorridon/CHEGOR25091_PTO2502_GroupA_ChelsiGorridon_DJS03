 import {DateUtility} from "../utils/dateFormat.js"
 
/**
 * PodcastCard component displays an individual podcast's details,
 * including image, title, genres, seasons, and last updated date.
 *
 * @component
 * @param {Object} props - The properties passed to the component.
 * @param {string} props.title - The title of the podcast.
 * @param {string} props.image - The image URL of the podcast cover.
 * @param {string[]} props.genres - An array of genre names for the podcast.
 * @param {number} props.seasons - The total number of seasons the podcast has.
 * @param {string} props.updated - The date when the podcast was last updated.
 *
 * @example
 * return (
 *   <PodcastCard
 *     title="Tech Talks"
 *     image="https://example.com/cover.jpg"
 *     genres={["Technology", "Innovation"]}
 *     seasons={3}
 *     updated="2025-09-15"
 *   />
 * )
 */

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
import { Link } from "react-router-dom";

export default function EventCard({ event, saved, onToggleSave, user }) {
  return (
    <article className="event-card">
      <div className="event-banner"><span>{event.category || "Event"}</span></div>
      <div className="event-content">
        <h3>{event.title}</h3>
        <p className="muted">{event.date} · {event.time || "Time TBA"}</p>
        <p>📍 {event.location || "Location TBA"}</p>
        <p className="description">{event.description}</p>
        <div className="card-actions">
          <Link className="button" to={`/events/${event.id}`}>Details</Link>
          {user && <button className="button secondary" onClick={() => onToggleSave(event.id)}>
            {saved ? "♥ Saved" : "♡ Save"}
          </button>}
        </div>
      </div>
    </article>
  );
}
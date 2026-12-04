import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

export default function EventDetails({ user }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get(`/events/${id}`).then((response) => setEvent(response.data))
      .catch(() => setError("Event not found. Make sure JSON Server is running."));
  }, [id]);

  async function removeEvent() {
    if (!window.confirm("Delete this event?")) return;
    try {
      await api.delete(`/events/${id}`);
      navigate("/events");
    } catch {
      setError("Could not delete event.");
    }
  }

  if (error) return <p className="error panel">{error}</p>;
  if (!event) return <p className="panel">Loading event...</p>;

  return (
    <article className="details panel">
      <p className="eyebrow">{event.category}</p>
      <h1>{event.title}</h1>
      <p className="muted">{event.date} · {event.time || "Time TBA"} · {event.location}</p>
      <p>{event.description || "No description provided."}</p>
      {event.organizer && <p><strong>Organizer:</strong> {event.organizer}</p>}
      <div className="hero-actions">
        <Link className="button secondary" to="/events">Back to events</Link>
        {user && <Link className="button" to={`/events/${id}/edit`}>Edit event</Link>}
        {user && <button className="button danger" onClick={removeEvent}>Delete event</button>}
      </div>
    </article>
  );
}
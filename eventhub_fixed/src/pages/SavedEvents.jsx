import { useEffect, useState } from "react";
import api from "../services/api";
import { getSavedIds, setSavedIds } from "../services/auth";
import EventCard from "../components/EventCard";

export default function SavedEvents({ user }) {
  const [events, setEvents] = useState([]);
  const [error, setError] = useState("");

  async function load() {
    try {
      const response = await api.get("/events");
      const ids = getSavedIds(user.email);
      setEvents(response.data.filter((event) => ids.includes(String(event.id))));
    } catch {
      setError("Could not load saved events. Start JSON Server.");
    }
  }

  useEffect(() => { load(); }, [user.email]);

  function unsave(id) {
    setSavedIds(user.email, getSavedIds(user.email).filter((savedId) => savedId !== String(id)));
    setEvents((old) => old.filter((event) => String(event.id) !== String(id)));
  }

  return (
    <section>
      <p className="eyebrow">YOUR PERSONAL COLLECTION</p>
      <h1>Saved Events</h1>
      {error && <p className="error">{error}</p>}
      {!error && events.length === 0 && <p className="panel">You haven't saved any events yet. Browse events and tap Save.</p>}
      <div className="event-grid">
        {events.map((event) => <EventCard key={event.id} event={event} user={user} saved onToggleSave={unsave} />)}
      </div>
    </section>
  );
}
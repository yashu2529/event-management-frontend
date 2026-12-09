
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import { getSavedIds, setSavedIds } from "../services/auth";
import EventCard from "../components/EventCard";

export default function Events({ user }) {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [error, setError] = useState("");

  async function loadEvents() {
    try {
      const response = await api.get("/events");
      setEvents(response.data);
      setError("");
    } catch (error) {
      console.error("Events loading error:", error);
      setError(error.message);
    }
  }

  useEffect(() => {
    loadEvents();
  }, []);

  const categories = useMemo(
    () => [
      "All",
      ...new Set(events.map((event) => event.category).filter(Boolean))
    ],
    [events]
  );

  const filtered = events.filter((event) => {
    const query = search.trim().toLowerCase();

    const matchesSearch = [
      event.title,
      event.location,
      event.description
    ].some((value) =>
      (value || "").toLowerCase().includes(query)
    );

    return matchesSearch &&
      (category === "All" || event.category === category);
  });

  function toggleSave(id) {
    if (!user) return;

    const current = getSavedIds(user.email);

    const next = current.includes(String(id))
      ? current.filter((savedId) => savedId !== String(id))
      : [...current, String(id)];

    setSavedIds(user.email, next);
    setEvents((old) => [...old]);
  }

  const savedIds = user ? getSavedIds(user.email) : [];

  return (
    <section>
      <div className="page-heading">
        <div>
          <p className="eyebrow">FIND YOUR NEXT EXPERIENCE</p>
          <h1>Upcoming Events</h1>
        </div>

        {user && (
          <Link className="button" to="/events/new">
            + Create Event
          </Link>
        )}
      </div>

      <div className="filters">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search title, location, or description..."
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>

      {error && <p className="error">{error}</p>}

      {!error && filtered.length === 0 && (
        <p className="panel">No events match your search.</p>
      )}

      <div className="event-grid">
        {filtered.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            user={user}
            saved={savedIds.includes(String(event.id))}
            onToggleSave={toggleSave}
          />
        ))}
      </div>
    </section>
  );
}

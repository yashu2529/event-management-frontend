import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";


const emptyEvent = {
  title: "", category: "Technology", date: "", time: "",
  location: "", description: "", organizer: ""
};

export default function EventForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyEvent);
  const [error, setError] = useState("");

  useEffect(() => {
    if (id) api.get(`/events/${id}`)
      .then((response) => setForm({ ...emptyEvent, ...response.data }))
      .catch(() => setError("Could not load this event."));
  }, [id]);

  function change(e) {
    setForm((old) => ({ ...old, [e.target.name]: e.target.value }));
  }

  async function submit(e) {
    e.preventDefault();
    if (!form.title.trim() || !form.date || !form.location.trim()) {
      setError("Please enter an event title, date, and location.");
      return;
    }
    try {
      if (id) await api.put(`/events/${id}`, form);
      else await api.post("/events", form);
      navigate("/events");
    } catch {
      setError("Could not save the event. Check that JSON Server is running.");
    }
  }

  return (
    <section className="form-panel">
      <p className="eyebrow">{id ? "UPDATE LISTING" : "ADD A NEW LISTING"}</p>
      <h1>{id ? "Edit Event" : "Create Event"}</h1>
      {error && <p className="error">{error}</p>}
      <form onSubmit={submit} className="form-grid">
        <label>Event title<input name="title" value={form.title} onChange={change} required /></label>
        <label>Category<select name="category" value={form.category} onChange={change}>
          {["Technology", "Arts", "Business", "Education", "Sports", "Community", "Other"].map((x) => <option key={x}>{x}</option>)}
        </select></label>
        <label>Date<input type="date" name="date" value={form.date} onChange={change} required /></label>
        <label>Time<input type="time" name="time" value={form.time} onChange={change} /></label>
        <label>Location<input name="location" value={form.location} onChange={change} required /></label>
        <label>Organizer<input name="organizer" value={form.organizer} onChange={change} /></label>
        <label className="full">Description<textarea name="description" rows="4" value={form.description} onChange={change} /></label>
        <div className="full form-actions"><button className="button">{id ? "Save Changes" : "Create Event"}</button><button type="button" className="button secondary" onClick={() => navigate("/events")}>Cancel</button></div>
      </form>
    </section>
  );
}
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="hero">
      <p className="eyebrow">YOUR NEXT EXPERIENCE STARTS HERE</p>
      <h1>Discover events.<br /><span>Make memories.</span></h1>
      <p className="hero-copy">Find exciting events, manage your own listings, and keep your favorites close.</p>
      <div className="hero-actions">
        <Link className="button" to="/events">Explore Events</Link>
        <Link className="button secondary" to="/signup">Create an account</Link>
      </div>
    </section>
  );
}
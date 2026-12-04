import { useState } from "react";
import { Link, Navigate, Route, Routes, useNavigate } from "react-router-dom";
import { getCurrentUser, saveCurrentUser, clearCurrentUser } from "./services/auth";
import Home from "./pages/Home";
import Events from "./pages/Events";
import EventForm from "./pages/EventForm";
import EventDetails from "./pages/EventDetails";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import SavedEvents from "./pages/SavedEvents";

function Protected({ children }) {
  return getCurrentUser() ? children : <Navigate to="/login" replace />;
}

export default function App() {
  const [user, setUser] = useState(getCurrentUser());
  const navigate = useNavigate();

  function handleLogin(nextUser) {
    saveCurrentUser(nextUser);
    setUser(nextUser);
    navigate("/events");
  }

  function handleLogout() {
    clearCurrentUser();
    setUser(null);
    navigate("/");
  }


  return (
    <>
      <header className="navbar">
        <Link className="brand" to="/">EventHub</Link>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/events">Events</Link>
          {user && <Link to="/saved">Saved Events</Link>}
          {user ? (
            <button className="nav-button" onClick={handleLogout}>Logout</button>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link className="nav-cta" to="/signup">Sign up</Link>
            </>
          )}
        </nav>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/events" element={<Events user={user} />} />
          <Route path="/events/new" element={<Protected><EventForm /></Protected>} />
          <Route path="/events/:id" element={<EventDetails user={user} />} />
          <Route path="/events/:id/edit" element={<Protected><EventForm /></Protected>} />
          <Route path="/saved" element={<Protected><SavedEvents user={user} /></Protected>} />
          <Route path="/signup" element={<Signup onSignup={handleLogin} />} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="*" element={<section className="panel"><h2>Page not found</h2><Link to="/events">Browse events</Link></section>} />
        </Routes>
      </main>
      <footer>EventHub · Discover, manage, and save events</footer>
    </>
  );
}
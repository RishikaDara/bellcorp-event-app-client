import { useEffect, useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import "../styles.css";

function Home() {
  const { token, logout } = useContext(AuthContext);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchEvents();
  }, [search, category]);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/events", {
        params: { search, category },
      });
      setEvents(data);
    } catch (err) {
      console.error("Error fetching events:", err);
      setEvents([]);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (eventId) => {
    if (!token) {
      alert("Please login to register for events.");
      navigate("/login");
      return;
    }
    try {
      await api.post(`/registration/${eventId}`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Registered successfully!");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to register");
    }
  };

  return (
    <div className="home-container">
      <nav>
        {!token ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        ) : (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <button className="btn" onClick={logout}>Logout</button>
          </>
        )}
      </nav>

      <h2 className="home-title">Available Events</h2>

      <div className="filters">
        <input
          type="text"
          placeholder="Search events..."
          className="search-bar"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="dropdown"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          <option value="Music">Music</option>
          <option value="Tech">Tech</option>
          <option value="Art">Art</option>
          <option value="Sports">Sports</option>
        </select>
      </div>

      {loading ? (
        <p>Loading events...</p>
      ) : events.length === 0 ? (
        <p>No events found.</p>
      ) : (
        <div className="events-grid">
          {events.map((e) => (
            <div key={e._id} className="event-card">
              <h3>{e.name}</h3>
              <p><strong>Organizer:</strong> {e.organizer}</p>
              <p><strong>Location:</strong> {e.location}</p>
              <p><strong>Date:</strong> {new Date(e.date).toLocaleDateString()}</p>
              {e.description && <p>{e.description}</p>}
              <button onClick={() => handleRegister(e._id)}>
                Register
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;






















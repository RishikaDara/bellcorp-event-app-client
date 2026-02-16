import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import { FaTrash } from "react-icons/fa";
import "../styles.css";

function Dashboard() {
  const { token, logout } = useContext(AuthContext);
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Redirect to login if not logged in
  useEffect(() => {
    if (!token) {
      navigate("/login");
    } else {
      fetchRegistrations();
    }
  }, [token]);

  // Fetch my registered events
  const fetchRegistrations = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/registration/my-events", {
        headers: { Authorization: `Bearer ${token}` },
      });
      // Only include registrations that have a valid event
      setRegistrations(data.filter((r) => r.event));
    } catch (err) {
      console.error("Error fetching registrations:", err);
      setRegistrations([]);
    } finally {
      setLoading(false);
    }
  };

  // Delete a registration
  const deleteRegistration = async (registrationId) => {
    try {
      await api.delete(`/registration/${registrationId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Registration cancelled successfully!");
      fetchRegistrations(); // Refresh list after deletion
    } catch (err) {
      console.error("Delete error:", err);
      alert(err.response?.data?.message || "Failed to cancel registration");
    }
  };

  if (!token) {
    return (
      <div className="dashboard-container">
        <p>Please login to view your registered events.</p>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <nav>
        <button className="btn" onClick={logout}>
          Logout
        </button>
      </nav>

      <h2 className="dashboard-title">My Registered Events</h2>

      {loading ? (
        <p>Loading your events...</p>
      ) : registrations.length === 0 ? (
        <p>No events registered yet.</p>
      ) : (
        <div className="events-grid">
          {registrations.map((reg) => (
            <div key={reg._id} className="event-card">
              <h3>{reg.event?.name}</h3>
              <p>
                <strong>Organizer:</strong> {reg.event?.organizer}
              </p>
              <p>
                <strong>Location:</strong> {reg.event?.location}
              </p>
              <p>
                <strong>Date:</strong>{" "}
                {new Date(reg.event?.date).toLocaleDateString()}
              </p>
              {reg.event?.description && <p>{reg.event.description}</p>}

              <FaTrash
                className="delete-icon"
                title="Cancel Registration"
                onClick={() => {
                  if (
                    window.confirm(
                      "Are you sure you want to cancel this registration?"
                    )
                  ) {
                    deleteRegistration(reg._id); // Use registration _id
                  }
                }}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
















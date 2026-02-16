import { useState } from "react";
import Login from "../pages/Login.jsx";
import Register from "../pages/Register.jsx";

function AuthModal({ show, onClose }) {
  const [activeTab, setActiveTab] = useState("login"); // "login" or "register"

  if (!show) return null;

  return (
    <div className="modal-backdrop">
      <div className="modal-content auth-modal">
        <div className="tabs">
          <button
            className={activeTab === "login" ? "tab active" : "tab"}
            onClick={() => setActiveTab("login")}
          >
            Login
          </button>
          <button
            className={activeTab === "register" ? "tab active" : "tab"}
            onClick={() => setActiveTab("register")}
          >
            Register
          </button>
        </div>

        <div className="tab-content">
          {activeTab === "login" ? <Login modalMode={true} onClose={onClose} /> : <Register modalMode={true} onClose={onClose} />}
        </div>

        <button className="modal-close" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

export default AuthModal;


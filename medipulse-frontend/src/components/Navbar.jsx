import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const fullName = localStorage.getItem("fullName");
  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <nav className="navbar navbar-dark bg-primary px-4">
      <span className="navbar-brand fw-bold">
        🏥 MediPulse
      </span>

      <div className="text-white">
        <span className="me-3">
          {fullName} ({role})
        </span>

        <button
          className="btn btn-light btn-sm"
          onClick={logout}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
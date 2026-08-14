import { Link, useLocation } from "react-router-dom";

function ReceptionistSidebar() {

  const location = useLocation();

  const activeStyle = "nav-link bg-primary text-white rounded";
  const normalStyle = "nav-link text-white";

  return (

    <div
      className="bg-dark text-white p-3"
      style={{
        width: "250px",
        minHeight: "100vh"
      }}
    >

      <h4 className="text-center mb-4">
        🏥 Reception
      </h4>

      <ul className="nav flex-column">

        <li className="nav-item mb-2">
          <Link
            to="/receptionist"
            className={
              location.pathname === "/receptionist"
                ? activeStyle
                : normalStyle
            }
          >
            📊 Dashboard
          </Link>
        </li>

        <li className="nav-item mb-2">
          <Link
            to="/patients"
            className={
              location.pathname.startsWith("/patients")
                ? activeStyle
                : normalStyle
            }
          >
            👤 Patients
          </Link>
        </li>

        <li className="nav-item mb-2">
          <Link
            to="/appointments"
            className={
              location.pathname.startsWith("/appointments")
                ? activeStyle
                : normalStyle
            }
          >
            📅 Appointments
          </Link>
        </li>
       
        <li className="nav-item mb-2">
    <Link
        to="/receptionist/profile"
        className={
            location.pathname === "/receptionist/profile"
                ? activeStyle
                : normalStyle
        }
    >
        👤 My Profile
    </Link>
</li>






      <li className="nav-item mb-2">
    <Link
        to="/opd-bills"
        className={
            location.pathname.startsWith("/opd-bills")
                ? activeStyle
                : normalStyle
        }
    >
        🧾 Bills
    </Link>
</li>

      </ul>

    </div>

  );

}

export default ReceptionistSidebar;
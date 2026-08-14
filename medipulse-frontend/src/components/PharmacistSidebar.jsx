import { Link, useLocation } from "react-router-dom";

function PharmacistSidebar() {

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
        💊 Pharmacist
      </h4>

      <ul className="nav flex-column">

        <li className="nav-item mb-2">
          <Link
            to="/pharmacist"
            className={
              location.pathname === "/pharmacist"
                ? activeStyle
                : normalStyle
            }
          >
            📊 Dashboard
          </Link>
        </li>

        <li className="nav-item mb-2">
          <Link
            to="/pharmacist/prescriptions"
            className={
              location.pathname.startsWith("/pharmacist/prescriptions")
                ? activeStyle
                : normalStyle
            }
          >
            📋 Prescriptions
          </Link>
        </li>


        



        <li className="nav-item mb-2">
          <Link
            to="/pharmacist/medicines"
            className={
              location.pathname.startsWith("/pharmacist/medicines")
                ? activeStyle
                : normalStyle
            }
          >
            💊 Medicines
          </Link>
        </li>

        <li className="nav-item mb-2">

    <Link
        to="/pharmacist/bills"
        className={
            location.pathname.startsWith("/pharmacist/bills")
                ? activeStyle
                : normalStyle
        }
    >
        🧾 Bills
    </Link>

</li>



        <li className="nav-item mb-2">
          <Link
            to="/pharmacist/profile"
            className={
              location.pathname === "/pharmacist/profile"
                ? activeStyle
                : normalStyle
            }
          >
            👤 My Profile
          </Link>
        </li>

      </ul>

    </div>

  );

}

export default PharmacistSidebar;
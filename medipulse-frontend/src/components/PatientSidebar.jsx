import { Link, useLocation } from "react-router-dom";

function PatientSidebar() {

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
                🧑‍🦽 Patient Panel
            </h4>

            <ul className="nav flex-column">

                {/* Dashboard */}

                <li className="nav-item mb-2">
                    <Link
                        to="/patient"
                        className={
                            location.pathname === "/patient"
                                ? activeStyle
                                : normalStyle
                        }
                    >
                        🏠 Dashboard
                    </Link>
                </li>

                {/* My Appointments */}

                <li className="nav-item mb-2">
                    <Link
                        to="/patient/appointments"
                        className={
                            location.pathname.startsWith("/patient/appointments")
                                ? activeStyle
                                : normalStyle
                        }
                    >
                        📅 My Appointments
                    </Link>
                </li>

                {/* My Prescriptions */}

                <li className="nav-item mb-2">
                    <Link
                        to="/patient/prescriptions"
                        className={
                            location.pathname.startsWith("/patient/prescriptions")
                                ? activeStyle
                                : normalStyle
                        }
                    >
                        💊 My Prescriptions
                    </Link>
                </li>

                {/* My Profile */}

                <li className="nav-item mb-2">
                    <Link
                        to="/patient/profile"
                        className={
                            location.pathname.startsWith("/patient/profile")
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

export default PatientSidebar;
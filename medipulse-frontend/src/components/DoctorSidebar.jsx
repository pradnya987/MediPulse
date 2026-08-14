import { Link, useLocation } from "react-router-dom";

function DoctorSidebar() {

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
                👨‍⚕️ Doctor Panel
            </h4>

            <ul className="nav flex-column">

                {/* Dashboard */}

                <li className="nav-item mb-2">
                    <Link
                        to="/doctor"
                        className={
                            location.pathname === "/doctor"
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
                        to="/doctor/appointments"
                        className={
                            location.pathname.startsWith("/doctor/appointments")
                                ? activeStyle
                                : normalStyle
                        }
                    >
                        📅 My Appointments
                    </Link>
                </li>

                {/* My Patients */}

                <li className="nav-item mb-2">
                    <Link
                        to="/doctor/patients"
                        className={
                            location.pathname.startsWith("/doctor/patients")
                                ? activeStyle
                                : normalStyle
                        }
                    >
                        👥 My Patients
                    </Link>
                </li>

               {/* My Prescriptions */}

                 <li className="nav-item mb-2">
                   <Link
                        to="/doctor/prescriptions"
                        className={
                            location.pathname.startsWith("/doctor/prescriptions")
                                ? activeStyle
                                : normalStyle
                        }
                        >
                        💊 My Prescriptions
                    </Link>
                 </li>

                {/* Profile */}

                <li className="nav-item mb-2">
                    <Link
                        to="/doctor/profile"
                        className={
                            location.pathname.startsWith("/doctor/profile")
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

export default DoctorSidebar;
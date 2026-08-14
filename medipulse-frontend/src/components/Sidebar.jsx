import { Link, useLocation } from "react-router-dom";

function Sidebar() {

    const location = useLocation();

    const activeStyle =
        "nav-link bg-primary text-white rounded";

    const normalStyle =
        "nav-link text-white";

    return (

        <div
            className="bg-dark text-white p-3"
            style={{
                width: "250px",
                minHeight: "100vh",
            }}
        >

            <h4 className="mb-4 text-center">
                🏥 MediPulse HMS
            </h4>

            <ul className="nav flex-column">

                {/* ================= DASHBOARD ================= */}

                <li className="nav-item mb-2">

                    <Link
                        to="/admin"
                        className={
                            location.pathname === "/admin"
                                ? activeStyle
                                : normalStyle
                        }
                    >
                        📊 Dashboard
                    </Link>

                </li>


                {/* ================= DOCTORS ================= */}

                <li className="nav-item mb-2">

                    <Link
                        to="/doctors"
                        className={
                            location.pathname.startsWith("/doctors")
                                ? activeStyle
                                : normalStyle
                        }
                    >
                        👨‍⚕️ Doctors
                    </Link>

                </li>


                {/* ================= PATIENTS ================= */}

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


                {/* ================= RECEPTIONISTS ================= */}

                <li className="nav-item mb-2">

                    <Link
                        to="/receptionists"
                        className={
                            location.pathname.startsWith("/receptionists")
                                ? activeStyle
                                : normalStyle
                        }
                    >
                        👩‍💼 Receptionists
                    </Link>

                </li>


                {/* ================= PHARMACISTS ================= */}

                <li className="nav-item mb-2">

                    <Link
                        to="/pharmacists"
                        className={
                            location.pathname.startsWith("/pharmacists")
                                ? activeStyle
                                : normalStyle
                        }
                    >
                        💊 Pharmacists
                    </Link>

                </li>


                {/* ================= MEDICINES ================= */}

                <li className="nav-item mb-2">

                    <Link
                        to="/medicines"
                        className={
                            location.pathname.startsWith("/medicines")
                                ? activeStyle
                                : normalStyle
                        }
                    >
                        💉 Medicines
                    </Link>

                </li>


                {/* ================= APPOINTMENTS ================= */}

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


                {/* ================= BILLS ================= */}

                <li className="nav-item mb-2">

                    <Link
                        to="/bills"
                        className={
                            location.pathname.startsWith("/bills")
                                ? activeStyle
                                : normalStyle
                        }
                    >
                        💰 Medicine Bills
                    </Link>

                </li>


                {/* ================= OPD BILLS ================= */}

                <li className="nav-item mb-2">

                    <Link
                        to="/opd-bills"
                        className={
                            location.pathname.startsWith("/opd-bills")
                                ? activeStyle
                                : normalStyle
                        }
                    >
                        🧾 OPD Bills
                    </Link>

                </li>


                {/* ================= REPORTS ================= */}

                <li className="nav-item mb-2">

                    <Link
                        to="/admin/reports"
                        className={
                            location.pathname.startsWith("/admin/reports")
                                ? activeStyle
                                : normalStyle
                        }
                    >
                        📈 Reports
                    </Link>

                </li>


                {/* ================= PROFILE ================= */}

                <li className="nav-item mb-2">

                    <Link
                        to="/admin/profile"
                        className={
                            location.pathname.startsWith("/admin/profile")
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

export default Sidebar;
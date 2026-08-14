import { useNavigate } from "react-router-dom";

function PatientNavbar() {

    const navigate = useNavigate();

    const handleLogout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("role");
        localStorage.removeItem("userId");

        navigate("/");

    };

    return (

        <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">

            <div className="container-fluid">

                <span className="navbar-brand fw-bold">
                    🧑‍🦽 Patient Portal
                </span>

                <div className="ms-auto d-flex align-items-center">

                    <span className="text-white me-3">
                        Welcome Patient
                    </span>

                    <button
                        className="btn btn-light btn-sm"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>

                </div>

            </div>

        </nav>

    );

}

export default PatientNavbar;
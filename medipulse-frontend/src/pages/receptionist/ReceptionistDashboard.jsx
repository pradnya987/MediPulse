import { Link } from "react-router-dom";
import ReceptionistLayout from "../../layouts/ReceptionistLayout";

function ReceptionistDashboard() {

    const fullName =
        localStorage.getItem("fullName");

    return (

        <ReceptionistLayout>

            <div className="container-fluid">

                <h2 className="mb-4">

                    Welcome,
                    {" "}
                    {fullName}

                </h2>

                <div className="row">

                    <div className="col-md-4 mb-4">

                        <div className="card shadow border-0">

                            <div className="card-body text-center">

                                <h1>👤</h1>

                                <h4>Patients</h4>

                                <p>
                                    Register & Manage Patients
                                </p>

                                <Link
                                    to="/patients"
                                    className="btn btn-primary"
                                >
                                    Open
                                </Link>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-4 mb-4">

                        <div className="card shadow border-0">

                            <div className="card-body text-center">

                                <h1>📅</h1>

                                <h4>Appointments</h4>

                                <p>
                                    Book Doctor Appointments
                                </p>

                                <Link
                                    to="/appointments"
                                    className="btn btn-success"
                                >
                                    Open
                                </Link>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-4 mb-4">

                        <div className="card shadow border-0">

                            <div className="card-body text-center">

                                <h1>🧾</h1>

                                <h4>Billing</h4>

                                <p>
                                    Generate Bills
                                </p>

                               <Link
                                to="/opd-bills"
                                className="btn btn-success"
                                >
                                  Open
                                </Link>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </ReceptionistLayout>

    );

}

export default ReceptionistDashboard;
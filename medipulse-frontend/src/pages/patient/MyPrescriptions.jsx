import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import PatientLayout from "../../components/PatientLayout";

import { getPrescriptionsByPatient } from "../../services/prescriptionService";

function MyPrescriptions() {

    const [prescriptions, setPrescriptions] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadPrescriptions();

    }, []);

    const loadPrescriptions = async () => {

        try {

            const patientId =
                localStorage.getItem("userId");

            const data =
                await getPrescriptionsByPatient(patientId);

            console.log(data);

            setPrescriptions(data);

        } catch (error) {

            console.error(error);

            alert("Unable to load prescriptions.");

        } finally {

            setLoading(false);

        }

    };

        return (

        <PatientLayout>

            <div className="container-fluid">

                <h2 className="mb-4">
                    My Prescriptions
                </h2>

                <div className="card shadow">

                    <div className="card-body">

                        {

                            loading ? (

                                <div className="text-center">

                                    Loading...

                                </div>

                            ) : (

                                <table className="table table-bordered table-hover">

                                    <thead className="table-primary">

                                        <tr>

                                            <th>ID</th>

                                            <th>Doctor</th>

                                            <th>Date</th>

                                            <th>Diagnosis</th>

                                            <th>Action</th>

                                        </tr>

                                    </thead>

                                    <tbody>
                                                                                {

                                            prescriptions.length === 0 ? (

                                                <tr>

                                                    <td
                                                        colSpan="5"
                                                        className="text-center"
                                                    >
                                                        No prescriptions found.
                                                    </td>

                                                </tr>

                                            ) : (

                                                prescriptions.map((prescription) => (

                                                    <tr key={prescription.prescriptionId}>

                                                        <td>
                                                            {prescription.prescriptionId}
                                                        </td>

                                                        <td>
                                                            {prescription.doctorName}
                                                        </td>

                                                        <td>
                                                            {prescription.prescriptionDate}
                                                        </td>

                                                        <td>
                                                            {
                                                                prescription.diagnosis
                                                                    ? prescription.diagnosis
                                                                    : "-"
                                                            }
                                                        </td>

                                                        <td>

                                                            <Link
                                                                to={`/patient/prescriptions/${prescription.prescriptionId}`}
                                                                className="btn btn-primary btn-sm"
                                                            >
                                                                View
                                                            </Link>

                                                        </td>

                                                    </tr>

                                                ))

                                            )

                                        }

                                    </tbody>

                                </table>

                            )

                        }

                    </div>

                </div>

            </div>

        </PatientLayout>

    );

}
export default MyPrescriptions;
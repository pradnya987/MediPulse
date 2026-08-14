import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

import DoctorLayout from "../../components/DoctorLayout";
import { getPrescriptionById } from "../../services/prescriptionService";

function ViewPrescription() {

    const { id } = useParams();

    const [prescription, setPrescription] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadPrescription();

    }, []);

    const loadPrescription = async () => {

        try {

            const data = await getPrescriptionById(id);

            setPrescription(data);

        }

        catch (error) {

            console.error(error);

            alert("Unable to load prescription.");

        }

        finally {

            setLoading(false);

        }

    };

    const handlePrint = () => {

        window.print();

    };

    if (loading) {

        return (

            <DoctorLayout>

                <div className="text-center mt-5">

                    Loading...

                </div>

            </DoctorLayout>

        );

    }

    if (!prescription) {

        return (

            <DoctorLayout>

                <div className="alert alert-danger">

                    Prescription not found.

                </div>

            </DoctorLayout>

        );

    }

    return (

        <DoctorLayout>

            <div className="container-fluid">

                <div className="d-flex justify-content-between align-items-center mb-4">

                    <h2>

                        Prescription Details

                    </h2>

                    <button
                        className="btn btn-primary no-print"
                        onClick={handlePrint}
                    >

                        🖨 Print Prescription

                    </button>

                </div>

                <div
                    className="card shadow"
                    id="prescription-print"
                >

                    <div className="card-header bg-primary text-white">

                        <h4 className="mb-0">

                            MEDIPULSE HOSPITAL

                        </h4>

                        <small>

                            Prescription #{prescription.prescriptionId}

                        </small>

                    </div>

                    <div className="card-body">

                        <div className="row mb-4">

                            <div className="col-md-6">

                                <strong>Patient :</strong>

                                <br />

                                {prescription.patientName}

                            </div>

                            <div className="col-md-6">

                                <strong>Doctor :</strong>

                                <br />

                                {prescription.doctorName}

                            </div>

                        </div>

                        <div className="row mb-4">

                            <div className="col-md-6">

                                <strong>Date :</strong>

                                <br />

                                {prescription.prescriptionDate}

                            </div>

                        </div>

                        <div className="mb-4">

                            <strong>Diagnosis</strong>

                            <p>

                                {prescription.diagnosis || "-"}

                            </p>

                        </div>

                        <div className="mb-4">

                            <strong>Notes</strong>

                            <p>

                                {prescription.notes || "-"}

                            </p>

                        </div>

                        <h4 className="mb-3">

                            Medicines

                        </h4>

                        <table className="table table-bordered">

                            <thead className="table-light">

                                <tr>

                                    <th>Medicine</th>

                                    <th>Dosage</th>

                                    <th>Frequency</th>

                                    <th>Duration</th>

                                    <th>Instructions</th>

                                </tr>

                            </thead>

                            <tbody>

                                {prescription.prescriptionItems.map((item) => (

                                    <tr key={item.prescriptionItemId}>

                                        <td>{item.medicineName}</td>

                                        <td>{item.dosage}</td>

                                        <td>{item.frequency}</td>

                                        <td>{item.duration}</td>

                                        <td>{item.instructions}</td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>
                                                <div className="mt-5 text-end">

                            <strong>

                                Doctor Signature

                            </strong>

                            <br />

                            <br />

                            ____________________________

                        </div>

                        <div className="mt-4 no-print">

                            <Link
                                to="/doctor/prescriptions"
                                className="btn btn-secondary me-2"
                            >

                                ← Back

                            </Link>

                            <button
                                className="btn btn-primary"
                                onClick={handlePrint}
                            >

                                🖨 Print Prescription

                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </DoctorLayout>

    );

}

export default ViewPrescription;
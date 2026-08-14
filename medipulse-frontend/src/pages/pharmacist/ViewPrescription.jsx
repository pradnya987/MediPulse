import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";

import PharmacistLayout from "../../layouts/PharmacistLayout";
import { getPrescriptionById } from "../../services/prescriptionService";
import { billExists } from "../../services/billService";

function ViewPrescription() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [prescription, setPrescription] = useState(null);
    const [alreadyGenerated, setAlreadyGenerated] = useState(false);

    useEffect(() => {
        loadPrescription();
    }, []);

    const loadPrescription = async () => {

        try {

            const data = await getPrescriptionById(id);

            setPrescription(data);

            // Check whether bill already exists
            const exists = await billExists(data.appointmentId);

            setAlreadyGenerated(exists);

        } catch (error) {

            console.error(error);

            Swal.fire(
                "Error",
                "Unable to load prescription.",
                "error"
            );
        }
    };

    if (!prescription) {

        return (
            <PharmacistLayout>

                <div className="text-center mt-5">

                    <div className="spinner-border text-primary"></div>

                </div>

            </PharmacistLayout>
        );
    }

    return (

        <PharmacistLayout>

            <div className="container-fluid">

                <div className="card shadow">

                    <div className="card-header bg-primary text-white">

                        <h3 className="mb-0">
                            Prescription Details
                        </h3>

                    </div>

                    <div className="card-body">

                        <div className="row mb-4">

                            <div className="col-md-6">

                                <h5>Patient</h5>

                                <p>{prescription.patientName}</p>

                            </div>

                            <div className="col-md-6">

                                <h5>Doctor</h5>

                                <p>{prescription.doctorName}</p>

                            </div>

                        </div>

                        <div className="row mb-4">

                            <div className="col-md-6">

                                <h5>Prescription Date</h5>

                                <p>{prescription.prescriptionDate}</p>

                            </div>

                            <div className="col-md-6">

                                <h5>Diagnosis</h5>

                                <p>{prescription.diagnosis}</p>

                            </div>

                        </div>

                        <div className="mb-4">

                            <h5>Notes</h5>

                            <p>{prescription.notes}</p>

                        </div>

                        <h5 className="mb-3">

                            Medicines

                        </h5>

                        <table className="table table-bordered">

                            <thead className="table-dark">

                                <tr>

                                    <th>Medicine</th>
                                    <th>Quantity</th>
                                    <th>Dosage</th>
                                    <th>Frequency</th>
                                    <th>Duration</th>
                                    <th>Instructions</th>

                                </tr>

                            </thead>

                            <tbody>

                                {prescription.prescriptionItems.map(item => (

                                    <tr key={item.prescriptionItemId}>

                                        <td>{item.medicineName}</td>
                                        <td>{item.quantity}</td>
                                        <td>{item.dosage}</td>
                                        <td>{item.frequency}</td>
                                        <td>{item.duration}</td>
                                        <td>{item.instructions}</td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                        <div className="text-end mt-4">

                            {alreadyGenerated ? (

                                <button
                                    className="btn btn-secondary"
                                    disabled
                                >
                                    ✔ Bill Already Generated
                                </button>

                            ) : (

                                <button
                                    className="btn btn-success"
                                    onClick={() =>
                                        navigate(
                                            `/pharmacist/generate-bill/${prescription.prescriptionId}`,
                                            {
                                                state: {
                                                    prescription
                                                }
                                            }
                                        )
                                    }
                                >
                                    💊 Generate Medicine Bill
                                </button>

                            )}

                        </div>

                    </div>

                </div>

            </div>

        </PharmacistLayout>
    );
}

export default ViewPrescription;
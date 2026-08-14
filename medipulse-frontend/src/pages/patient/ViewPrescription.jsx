import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import PatientLayout from "../../components/PatientLayout";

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

            const data =
                await getPrescriptionById(id);

            console.log(data);

            setPrescription(data);

        } catch (error) {

            console.error(error);

            alert("Unable to load prescription.");

        } finally {

            setLoading(false);

        }

    };

        if (loading) {

        return (

            <PatientLayout>

                <div className="text-center mt-5">

                    Loading...

                </div>

            </PatientLayout>

        );

    }

    if (!prescription) {

        return (

            <PatientLayout>

                <div className="alert alert-danger">

                    Prescription not found.

                </div>

            </PatientLayout>

        );

    }

    return (

        <PatientLayout>

            <div className="container">

                <div className="card shadow">

                    <div className="card-header bg-primary text-white">

                        <h3 className="mb-0">

                            Prescription Details

                        </h3>

                    </div>

                    <div className="card-body">

                        <div className="row mb-3">

                            <div className="col-md-6">

                                <strong>Prescription ID :</strong>

                                {" "}
                                {prescription.prescriptionId}

                            </div>

                            <div className="col-md-6">

                                <strong>Appointment ID :</strong>

                                {" "}
                                {prescription.appointmentId}

                            </div>

                        </div>

                        <div className="row mb-3">

                            <div className="col-md-6">

                                <strong>Doctor :</strong>

                                {" "}
                                {prescription.doctorName}

                            </div>

                            <div className="col-md-6">

                                <strong>Date :</strong>

                                {" "}
                                {prescription.prescriptionDate}

                            </div>

                        </div>

                        <div className="mb-3">

                            <strong>Diagnosis :</strong>

                            <p>{prescription.diagnosis}</p>

                        </div>

                        <div className="mb-4">

                            <strong>Notes :</strong>

                            <p>{prescription.notes}</p>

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

                                                                {
                                    prescription.prescriptionItems.length === 0 ? (

                                        <tr>

                                            <td
                                                colSpan="5"
                                                className="text-center"
                                            >
                                                No medicines prescribed.

                                            </td>

                                        </tr>

                                    ) : (

                                        prescription.prescriptionItems.map((item) => (

                                            <tr
                                                key={item.prescriptionItemId}
                                            >

                                                <td>
                                                    {item.medicineName}
                                                </td>

                                                <td>
                                                    {item.dosage}
                                                </td>

                                                <td>
                                                    {item.frequency}
                                                </td>

                                                <td>
                                                    {item.duration}
                                                </td>

                                                <td>
                                                    {item.instructions}
                                                </td>

                                            </tr>

                                        ))

                                    )
                                }

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </PatientLayout>

    );

}
export default ViewPrescription;
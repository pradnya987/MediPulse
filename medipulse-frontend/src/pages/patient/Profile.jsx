import { useEffect, useState } from "react";

import PatientLayout from "../../components/PatientLayout";

import { getPatientById } from "../../services/patientService";

function Profile() {

    const [patient, setPatient] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadProfile();

    }, []);

    const loadProfile = async () => {

        try {

            const patientId =
                localStorage.getItem("userId");

            const data =
                await getPatientById(patientId);

            console.log(data);

            setPatient(data);

        } catch (error) {

            console.error(error);

            alert("Unable to load profile.");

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

    if (!patient) {

        return (

            <PatientLayout>

                <div className="alert alert-danger">

                    Patient profile not found.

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

                            My Profile

                        </h3>

                    </div>

                    <div className="card-body">

                        <div className="row">

                            <div className="col-md-6 mb-3">

                                <strong>Patient Code :</strong>

                                <p>{patient.patientCode}</p>

                            </div>

                            <div className="col-md-6 mb-3">

                                <strong>Full Name :</strong>

                                <p>{patient.fullName}</p>

                            </div>

                            <div className="col-md-6 mb-3">

                                <strong>Email :</strong>

                                <p>{patient.email}</p>

                            </div>

                            <div className="col-md-6 mb-3">

                                <strong>Mobile :</strong>

                                <p>{patient.mobile}</p>

                            </div>

                            <div className="col-md-6 mb-3">

                                <strong>Date of Birth :</strong>

                                <p>{patient.dateOfBirth}</p>

                            </div>

                            <div className="col-md-6 mb-3">

                                <strong>Gender :</strong>

                                <p>{patient.gender}</p>

                            </div>
                                                        <div className="col-md-6 mb-3">

                                <strong>Blood Group :</strong>

                                <p>{patient.bloodGroup}</p>

                            </div>

                            <div className="col-md-6 mb-3">

                                <strong>Emergency Contact :</strong>

                                <p>{patient.emergencyContact}</p>

                            </div>

                            <div className="col-md-12 mb-3">

                                <strong>Address :</strong>

                                <p>{patient.address}</p>

                            </div>

                            <div className="col-md-12 mb-3">

                                <strong>Allergies :</strong>

                                <p>
                                    {
                                        patient.allergies
                                            ? patient.allergies
                                            : "No allergies recorded"
                                    }
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </PatientLayout>

    );

}

export default Profile;
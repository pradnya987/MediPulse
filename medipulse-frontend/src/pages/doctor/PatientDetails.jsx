import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import DoctorLayout from "../../components/DoctorLayout";
import { getPatientById } from "../../services/patientService";

function PatientDetails() {

    const { id } = useParams();

    const [patient, setPatient] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadPatient();

    }, []);

    const loadPatient = async () => {

        try {

            const data = await getPatientById(id);

            setPatient(data);

        } catch (error) {

            console.error(error);

            alert("Unable to load patient details.");

        } finally {

            setLoading(false);

        }

    };

    if (loading) {

        return (

            <DoctorLayout>

                <div className="container mt-5 text-center">

                    <h4>Loading...</h4>

                </div>

            </DoctorLayout>

        );

    }

    if (!patient) {

        return (

            <DoctorLayout>

                <div className="container mt-5">

                    <div className="alert alert-danger">

                        Patient not found.

                    </div>

                </div>

            </DoctorLayout>

        );

    }

    return (

        <DoctorLayout>

            <div className="container-fluid">

                <h2 className="mb-4">

                    Patient Details

                </h2>

                <div className="card shadow">

                    <div className="card-header bg-primary text-white">

                        <h4 className="mb-0">

                            {patient.fullName}

                        </h4>

                    </div>

                    <div className="card-body">

                        <div className="row">

                            <div className="col-md-6 mb-3">

                                <strong>Patient Code</strong>

                                <br />

                                {patient.patientCode}

                            </div>

                            <div className="col-md-6 mb-3">

                                <strong>Gender</strong>

                                <br />

                                {patient.gender}

                            </div>

                            <div className="col-md-6 mb-3">

                                <strong>Date of Birth</strong>

                                <br />

                                {patient.dateOfBirth}

                            </div>

                            <div className="col-md-6 mb-3">

                                <strong>Blood Group</strong>

                                <br />

                                {patient.bloodGroup}

                            </div>

                            <div className="col-md-6 mb-3">

                                <strong>Mobile</strong>

                                <br />

                                {patient.mobile}

                            </div>

                            <div className="col-md-6 mb-3">

                                <strong>Email</strong>

                                <br />

                                {patient.email}

                            </div>

                            <div className="col-md-12 mb-3">

                                <strong>Address</strong>

                                <br />

                                {patient.address}

                            </div>

                            <div className="col-md-6 mb-3">

                                <strong>Emergency Contact</strong>

                                <br />

                                {patient.emergencyContact}

                            </div>

                            <div className="col-md-6 mb-3">

                                <strong>Allergies</strong>

                                <br />

                                {patient.allergies || "None"}

                            </div>

                        </div>

                    </div>

                </div>

                <div className="mt-4">

                    <Link
                        to="/doctor/patients"
                        className="btn btn-secondary"
                    >
                        ← Back to Patients
                    </Link>

                </div>

            </div>

        </DoctorLayout>

    );

}

export default PatientDetails;
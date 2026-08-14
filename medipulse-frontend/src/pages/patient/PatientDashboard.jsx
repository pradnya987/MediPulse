import { useEffect, useState } from "react";

import PatientLayout from "../../components/PatientLayout";

import { getAppointmentsByPatient } from "../../services/appointmentService";
import { getPrescriptionsByPatient } from "../../services/prescriptionService";

function PatientDashboard() {

    const [appointmentCount, setAppointmentCount] = useState(0);

    const [prescriptionCount, setPrescriptionCount] = useState(0);

    const [doctorCount, setDoctorCount] = useState(0);

    useEffect(() => {

        loadDashboard();

    }, []);

    const loadDashboard = async () => {

        try {

            const patientId = localStorage.getItem("userId");

            const appointments =
                await getAppointmentsByPatient(patientId);

            const prescriptions =
                await getPrescriptionsByPatient(patientId);

            setAppointmentCount(appointments.length);

            setPrescriptionCount(prescriptions.length);

            const doctors = new Set(
                appointments.map(a => a.doctorId)
            );

            setDoctorCount(doctors.size);

        }

        catch (error) {

            console.error(error);

        }

    };

        return (

        <PatientLayout>

            <div className="container-fluid">

                <h2 className="mb-4">
                    Patient Dashboard
                </h2>

                <div className="row">

                    <div className="col-md-4 mb-4">

                        <div className="card shadow text-center">

                            <div className="card-body">

                                <h3>
                                    My Appointments
                                </h3>

                                <h1 className="text-primary">
                                    {appointmentCount}
                                </h1>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-4 mb-4">

                        <div className="card shadow text-center">

                            <div className="card-body">

                                <h3>
                                    My Prescriptions
                                </h3>

                                <h1 className="text-success">
                                    {prescriptionCount}
                                </h1>

                            </div>

                        </div>

                    </div>

                                        <div className="col-md-4 mb-4">

                        <div className="card shadow text-center">

                            <div className="card-body">

                                <h3>
                                    Doctors Consulted
                                </h3>

                                <h1 className="text-danger">
                                    {doctorCount}
                                </h1>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </PatientLayout>

    );

}

export default PatientDashboard;
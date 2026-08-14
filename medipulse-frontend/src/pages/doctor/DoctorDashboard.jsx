import { useEffect, useState } from "react";

import DoctorLayout from "../../components/DoctorLayout";

import { getAppointmentsByDoctor } from "../../services/appointmentService";
import { getPrescriptionsByDoctor } from "../../services/prescriptionService";

function DoctorDashboard() {

    const [todayAppointments, setTodayAppointments] = useState(0);

    const [patientCount, setPatientCount] = useState(0);

    const [prescriptionCount, setPrescriptionCount] = useState(0);

    useEffect(() => {

        loadDashboard();

    }, []);

    const loadDashboard = async () => {
                try {

            const doctorId = localStorage.getItem("userId");

            const appointments =
                await getAppointmentsByDoctor(doctorId);

            const prescriptions =
                await getPrescriptionsByDoctor(doctorId);

            // Local Date (avoids timezone issue)
            const now = new Date();

            const today =
                now.getFullYear() +
                "-" +
                String(now.getMonth() + 1).padStart(2, "0") +
                "-" +
                String(now.getDate()).padStart(2, "0");

            console.log("Today:", today);
            console.log("Appointments:", appointments);

            // Today's appointments
            const todaysAppointments = appointments.filter(
                appointment =>
                    appointment.appointmentDate === today &&
                    appointment.status === "BOOKED"
            );

            setTodayAppointments(
                todaysAppointments.length
            );

            // Unique patients
            const uniquePatients = new Set(
                appointments
                    .filter(
                        appointment =>
                            appointment.status !== "CANCELLED"
                    )
                    .map(
                        appointment =>
                            appointment.patientId
                    )
            );

            setPatientCount(
                uniquePatients.size
            );

            // Total prescriptions
            setPrescriptionCount(
                prescriptions.length
            );

        }

        catch (error) {

            console.error(error);

            alert("Unable to load dashboard.");

        }

            };

    return (

        <DoctorLayout>

            <div className="container-fluid">

                <h2 className="mb-4">
                    Doctor Dashboard
                </h2>

                <div className="row">
                                        <div className="col-md-4 mb-4">

                        <div className="card shadow text-center">

                            <div className="card-body">

                                <h3>Today's Appointments</h3>

                                <h1 className="text-primary">
                                    {todayAppointments}
                                </h1>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-4 mb-4">

                        <div className="card shadow text-center">

                            <div className="card-body">

                                <h3>My Patients</h3>

                                <h1 className="text-success">
                                    {patientCount}
                                </h1>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-4 mb-4">

                        <div className="card shadow text-center">

                            <div className="card-body">

                                <h3>Prescriptions</h3>

                                <h1 className="text-danger">
                                    {prescriptionCount}
                                </h1>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </DoctorLayout>

    );

}

export default DoctorDashboard;
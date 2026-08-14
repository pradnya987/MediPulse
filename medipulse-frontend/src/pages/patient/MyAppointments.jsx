import { useEffect, useState } from "react";
import PatientLayout from "../../components/PatientLayout";
import { getAppointmentsByPatient } from "../../services/appointmentService";

function MyAppointments() {

    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadAppointments();

    }, []);

    const loadAppointments = async () => {

        try {

            const patientId = localStorage.getItem("userId");

            const data =
                await getAppointmentsByPatient(patientId);

            console.log(data);

            setAppointments(data);

        } catch (error) {

            console.error(error);

            alert("Unable to load appointments.");

        } finally {

            setLoading(false);

        }

    };

    const getStatusBadge = (status) => {

        switch (status) {

            case "BOOKED":
                return "badge bg-primary";

            case "COMPLETED":
                return "badge bg-success";

            case "CANCELLED":
                return "badge bg-danger";

            default:
                return "badge bg-secondary";

        }

    };

        return (

        <PatientLayout>

            <div className="container-fluid">

                <h2 className="mb-4">
                    My Appointments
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

                                            <th>Appointment No.</th>

                                            <th>Doctor</th>

                                            <th>Specialization</th>

                                            <th>Date</th>

                                            <th>Time</th>

                                            <th>Token</th>

                                            <th>Status</th>

                                            <th>Fee</th>

                                        </tr>

                                    </thead>

                                    <tbody>
                                                                                {

                                            appointments.length === 0 ? (

                                                <tr>

                                                    <td
                                                        colSpan="9"
                                                        className="text-center"
                                                    >
                                                        No appointments found.
                                                    </td>

                                                </tr>

                                            ) : (

                                                appointments.map((appointment) => (

                                                    <tr key={appointment.appointmentId}>

                                                        <td>
                                                            {appointment.appointmentId}
                                                        </td>

                                                        <td>
                                                            {appointment.appointmentNumber}
                                                        </td>

                                                        <td>
                                                            {appointment.doctorName}
                                                        </td>

                                                        <td>
                                                            {appointment.specialization}
                                                        </td>

                                                        <td>
                                                            {appointment.appointmentDate}
                                                        </td>

                                                        <td>
                                                            {appointment.appointmentTime}
                                                        </td>

                                                        <td>
                                                            {appointment.tokenNumber}
                                                        </td>

                                                        <td>

                                                            <span
                                                                className={
                                                                    getStatusBadge(
                                                                        appointment.status
                                                                    )
                                                                }
                                                            >
                                                                {appointment.status}
                                                            </span>

                                                        </td>

                                                        <td>
                                                            ₹ {appointment.consultationFee}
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
export default MyAppointments;
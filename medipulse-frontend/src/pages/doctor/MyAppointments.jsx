import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import DoctorLayout from "../../components/DoctorLayout";
import { getAppointmentsByDoctor } from "../../services/appointmentService";
import { getPrescriptionByAppointmentId } from "../../services/prescriptionService";

function MyAppointments() {

    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadAppointments();

    }, []);

    const loadAppointments = async () => {

        try {

            const doctorId = localStorage.getItem("userId");

            const data = await getAppointmentsByDoctor(doctorId);

            const updatedAppointments = await Promise.all(

                data.map(async (appointment) => {

                    if (appointment.status !== "COMPLETED") {

                        return {

                            ...appointment,

                            prescriptionId: null

                        };

                    }

                    try {

                        const prescription =
                            await getPrescriptionByAppointmentId(
                                appointment.appointmentId
                            );

                        return {

                            ...appointment,

                            prescriptionId:
                                prescription.prescriptionId

                        };

                    }

                    catch {

                        return {

                            ...appointment,

                            prescriptionId: null

                        };

                    }

                })

            );

            setAppointments(updatedAppointments);

        }

        catch (error) {

            console.error(error);

            alert("Unable to load appointments.");

        }

        finally {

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

        <DoctorLayout>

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

                                            <th>Patient</th>

                                            <th>Date</th>

                                            <th>Time</th>

                                            <th>Token</th>

                                            <th>Status</th>

                                            <th>Fee</th>

                                            <th>Actions</th>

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

                                                    <tr
                                                        key={appointment.appointmentId}
                                                    >

                                                        <td>

                                                            {appointment.appointmentId}

                                                        </td>

                                                        <td>

                                                            {appointment.appointmentNumber}

                                                        </td>

                                                        <td>

                                                            {appointment.patientName}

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

                                                        <td>
                                                                                                                        {

                                                                appointment.status === "BOOKED" && (

                                                                    <Link
                                                                        to={`/doctor/prescriptions/write/${appointment.appointmentId}`}
                                                                        className="btn btn-success btn-sm"
                                                                    >

                                                                        Write Prescription

                                                                    </Link>

                                                                )

                                                            }

                                                            {

                                                                appointment.status === "COMPLETED" &&
                                                                appointment.prescriptionId && (

                                                                    <Link
                                                                        to={`/doctor/prescriptions/${appointment.prescriptionId}`}
                                                                        className="btn btn-primary btn-sm"
                                                                    >

                                                                        View Prescription

                                                                    </Link>

                                                                )

                                                            }

                                                            {

                                                                appointment.status === "CANCELLED" && (

                                                                    <span className="text-muted">

                                                                        —

                                                                    </span>

                                                                )

                                                            }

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

        </DoctorLayout>

    );

}

export default MyAppointments;
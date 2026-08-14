import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";

import AdminLayout from "../../layouts/AdminLayout";
import AppointmentForm from "./AppointmentForm";

import {
    getAppointmentById,
    updateAppointment
} from "../../services/appointmentService";

function EditAppointment() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [formData, setFormData] = useState({

        patientId: "",

        doctorId: "",

        appointmentDate: "",

        appointmentTime: "",

        symptoms: ""

    });

    useEffect(() => {

        loadAppointment();

    }, []);

    const loadAppointment = async () => {

        try {

            const data = await getAppointmentById(id);

            setFormData({

                patientId: data.patientId,

                doctorId: data.doctorId,

                appointmentDate: data.appointmentDate,

                appointmentTime: data.appointmentTime,

                symptoms: data.symptoms

            });

        }
        catch (error) {

            console.error(error);

            Swal.fire(
                "Error",
                "Unable to load appointment.",
                "error"
            );

        }

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await updateAppointment(id, formData);

            Swal.fire(
                "Success",
                "Appointment updated successfully.",
                "success"
            );

            navigate("/appointments");

        }
        catch (error) {

            console.error(error);

            Swal.fire(
                "Error",
                error.response?.data?.message ||
                "Unable to update appointment.",
                "error"
            );

        }

    };

    return (

        <AdminLayout>

            <div className="container-fluid">

                <div className="card shadow">

                    <div className="card-header bg-warning">

                        <h4>Edit Appointment</h4>

                    </div>

                    <div className="card-body">

                        <AppointmentForm

                            formData={formData}

                            setFormData={setFormData}

                            handleSubmit={handleSubmit}

                            buttonText="Update Appointment"

                        />

                    </div>

                </div>

            </div>

        </AdminLayout>

    );

}

export default EditAppointment;
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import AdminLayout from "../../layouts/AdminLayout";
import AppointmentForm from "./AppointmentForm";
import { addAppointment } from "../../services/appointmentService";

function AddAppointment() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({

        patientId: "",

        doctorId: "",

        appointmentDate: "",

        appointmentTime: "",

        symptoms: ""

    });

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await addAppointment(formData);

            Swal.fire({

                icon: "success",

                title: "Success",

                text: "Appointment booked successfully."

            });

            navigate("/appointments");

        }
        catch (error) {

            console.error(error);

            Swal.fire({

                icon: "error",

                title: "Error",

                text:
                    error.response?.data?.message ||
                    "Unable to book appointment."

            });

        }

    };

    return (

        <AdminLayout>

            <div className="container-fluid">

                <div className="card shadow">

                    <div className="card-header bg-primary text-white">

                        <h4 className="mb-0">

                            Book Appointment

                        </h4>

                    </div>

                    <div className="card-body">

                        <AppointmentForm

                            formData={formData}

                            setFormData={setFormData}

                            handleSubmit={handleSubmit}

                            buttonText="Book Appointment"

                        />

                    </div>

                </div>

            </div>

        </AdminLayout>

    );

}

export default AddAppointment;
import { useEffect, useState } from "react";

import { getAllPatients } from "../../services/patientService";
import { getDoctorsForDropdown } from "../../services/doctorService";

import PatientModal from "../../components/PatientModal";

function AppointmentForm({
    formData,
    setFormData,
    handleSubmit,
    buttonText
}) {

    const [patients, setPatients] = useState([]);
    const [doctors, setDoctors] = useState([]);

    const [showPatientModal, setShowPatientModal] = useState(false);

    useEffect(() => {
        loadPatients();
        loadDoctors();
    }, []);

    const loadPatients = async (newPatient = null) => {

        try {

            const data = await getAllPatients();

            setPatients(data);

            // Automatically select newly added patient
            if (newPatient) {

                setFormData(prev => ({
                    ...prev,
                    patientId: newPatient.userId
                }));

            }

        }
        catch (error) {

            console.error(error);

        }

    };

    const loadDoctors = async () => {

        try {

            const data =
                await getDoctorsForDropdown();

            setDoctors(data);

        }
        catch (error) {

            console.error(error);

        }

    };

    return (

        <>

            <form onSubmit={handleSubmit}>

                {/* ================= Patient ================= */}

                <div className="mb-3">

                    <div className="d-flex justify-content-between align-items-center mb-2">

                        <label className="form-label mb-0">

                            Patient

                        </label>

                        <button
                            type="button"
                            className="btn btn-success btn-sm"
                            onClick={() => setShowPatientModal(true)}
                        >
                            + New Patient
                        </button>

                    </div>

                    <select
                        className="form-select"
                        value={formData.patientId}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                patientId: e.target.value
                            })
                        }
                        required
                    >

                        <option value="">
                            Select Patient
                        </option>

                        {patients.map((patient) => (

                            <option
                                key={patient.userId}
                                value={patient.userId}
                            >

                                {patient.fullName}

                            </option>

                        ))}

                    </select>

                </div>

                {/* ================= Doctor ================= */}

                <div className="mb-3">

                    <label className="form-label">

                        Doctor

                    </label>

                    <select
                        className="form-select"
                        value={formData.doctorId}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                doctorId: e.target.value
                            })
                        }
                        required
                    >

                        <option value="">
                            Select Doctor
                        </option>

                        {doctors.map((doctor) => (

                            <option
                                key={doctor.userId}
                                value={doctor.userId}
                            >

                                {doctor.fullName}
                                {" - "}
                                {doctor.specialization}

                            </option>

                        ))}

                    </select>

                </div>

                {/* ================= Date & Time ================= */}

                <div className="row">

                    <div className="col-md-6">

                        <label className="form-label">

                            Appointment Date

                        </label>

                        <input
                            type="date"
                            className="form-control"
                            value={formData.appointmentDate}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    appointmentDate: e.target.value
                                })
                            }
                            required
                        />

                    </div>

                    <div className="col-md-6">

                        <label className="form-label">

                            Appointment Time

                        </label>

                        <input
                            type="time"
                            className="form-control"
                            value={formData.appointmentTime}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    appointmentTime: e.target.value
                                })
                            }
                            required
                        />

                    </div>

                </div>

                {/* ================= Symptoms ================= */}

                <div className="mt-3">

                    <label className="form-label">

                        Symptoms

                    </label>

                    <textarea
                        className="form-control"
                        rows="4"
                        value={formData.symptoms}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                symptoms: e.target.value
                            })
                        }
                        required
                    />

                </div>

                <button
                    className="btn btn-primary mt-4"
                    type="submit"
                >

                    {buttonText}

                </button>

            </form>

            {/* ================= Patient Modal ================= */}

            <PatientModal
                show={showPatientModal}
                onClose={() => setShowPatientModal(false)}
                refreshPatients={loadPatients}
            />

        </>

    );

}

export default AppointmentForm;
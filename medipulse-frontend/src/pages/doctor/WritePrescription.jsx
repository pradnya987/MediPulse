import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import DoctorLayout from "../../components/DoctorLayout";

import { getAppointmentById } from "../../services/appointmentService";
import { getAllMedicines } from "../../services/medicineService";
import { createPrescription } from "../../services/prescriptionService";

function WritePrescription() {

    const navigate = useNavigate();

    const { appointmentId } = useParams();

    const [appointment, setAppointment] = useState(null);

    const [medicines, setMedicines] = useState([]);

    const [loading, setLoading] = useState(true);

    const [form, setForm] = useState({

        appointmentId: "",

        doctorId: "",

        patientId: "",

        prescriptionDate:
            new Date().toISOString().split("T")[0],

        diagnosis: "",

        notes: "",

        prescriptionItems: [

            {

                medicineId: "",

                dosage: "",

                frequency: "",

                duration: "",

                instructions: ""

            }

        ]

    });

    useEffect(() => {

        loadData();

    }, []);

    const loadData = async () => {

        try {

            const medicineList =
                await getAllMedicines();

            setMedicines(medicineList);

            const appointmentData =
                await getAppointmentById(appointmentId);

            setAppointment(appointmentData);

            setForm((prev) => ({

                ...prev,

                appointmentId:
                    appointmentData.appointmentId,

                doctorId:
                    appointmentData.doctorId,

                patientId:
                    appointmentData.patientId

            }));

        }

        catch (error) {

            console.error(error);

            alert("Unable to load data.");

        }

        finally {

            setLoading(false);

        }

    };

        const handleChange = (e) => {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });

    };

    const handleMedicineChange = (index, e) => {

        const items = [...form.prescriptionItems];

        items[index][e.target.name] = e.target.value;

        setForm({

            ...form,

            prescriptionItems: items

        });

    };

    const addMedicine = () => {

        setForm({

            ...form,

            prescriptionItems: [

    {

    medicineId: "",

    quantity: "",

    dosage: "",

    frequency: "",

    duration: "",

    instructions: ""

}

]

        });

    };

    const removeMedicine = (index) => {

        if (form.prescriptionItems.length === 1) {

            return;

        }

        const items = [...form.prescriptionItems];

        items.splice(index, 1);

        setForm({

            ...form,

            prescriptionItems: items

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const payload = {

                appointmentId: form.appointmentId,

                doctorId: form.doctorId,

                patientId: form.patientId,

                prescriptionDate: form.prescriptionDate,

                diagnosis: form.diagnosis,

                notes: form.notes,

                prescriptionItems:

    form.prescriptionItems.map(item => ({

        medicineId: Number(item.medicineId),

        quantity: Number(item.quantity),

        dosage: item.dosage,

        frequency: item.frequency,

        duration: item.duration,

        instructions: item.instructions

    }))

            };

            await createPrescription(payload);

            alert("Prescription saved successfully.");

            navigate("/doctor/prescriptions");

        }

        catch (error) {

            console.error(error);

            alert(

                error.response?.data?.message ||

                "Failed to save prescription."

            );

        }

    };

    if (loading) {

        return (

            <DoctorLayout>

                <div className="container mt-4">

                    <h4>Loading...</h4>

                </div>

            </DoctorLayout>

        );

    }

        return (

        <DoctorLayout>

            <div className="container-fluid">

                <div className="card shadow">

                    <div className="card-header bg-primary text-white">

                        <h3 className="mb-0">

                            Write Prescription

                        </h3>

                    </div>

                    <div className="card-body">

                        <form onSubmit={handleSubmit}>

                            <div className="row mb-3">

                                <div className="col-md-6">

                                    <label className="form-label">

                                        Patient

                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        value={appointment?.patientName || ""}
                                        readOnly
                                    />

                                </div>

                                <div className="col-md-6">

                                    <label className="form-label">

                                        Doctor

                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        value={appointment?.doctorName || ""}
                                        readOnly
                                    />

                                </div>

                            </div>

                            <div className="row mb-3">

                                <div className="col-md-6">

                                    <label className="form-label">

                                        Prescription Date

                                    </label>

                                    <input
                                        type="date"
                                        className="form-control"
                                        name="prescriptionDate"
                                        value={form.prescriptionDate}
                                        onChange={handleChange}
                                    />

                                </div>

                            </div>

                            <div className="mb-3">

                                <label className="form-label">

                                    Diagnosis

                                </label>

                                <textarea
                                    className="form-control"
                                    rows="3"
                                    name="diagnosis"
                                    value={form.diagnosis}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="mb-4">

                                <label className="form-label">

                                    Notes

                                </label>

                                <textarea
                                    className="form-control"
                                    rows="3"
                                    name="notes"
                                    value={form.notes}
                                    onChange={handleChange}
                                />

                            </div>

                            <hr />

                            <h5 className="mb-3">

                                Medicines

                            </h5>

                            {

                                form.prescriptionItems.map((item, index) => (

                                    <div
                                        className="card mb-3"
                                        key={index}
                                    >

                                        <div className="card-body">

                                            <div className="row">

                                                <div className="col-md-3">

                                                    <label className="form-label">

                                                        Medicine

                                                    </label>

                                                    <select
                                                        className="form-select"
                                                        name="medicineId"
                                                        value={item.medicineId}
                                                        onChange={(e) =>
                                                            handleMedicineChange(index, e)
                                                        }
                                                    >

                                                        <option value="">

                                                            Select Medicine

                                                        </option>

                                                        {

                                                            medicines.map((medicine) => (

                                                                <option
                                                                    key={medicine.medicineId}
                                                                    value={medicine.medicineId}
                                                                >

                                                                    {medicine.medicineName}

                                                                </option>

                                                            ))

                                                        }

                                                    </select>

                                                </div>


                                                <div className="col-md-1">

    <label className="form-label">

        Qty

    </label>

    <input
        type="number"
        min="1"
        className="form-control"
        name="quantity"
        value={item.quantity}
        onChange={(e) =>
            handleMedicineChange(index, e)
        }
    />

</div>






                                                <div className="col-md-2">

                                                    <label className="form-label">

                                                        Dosage

                                                    </label>

                                                    <input
                                                        className="form-control"
                                                        name="dosage"
                                                        value={item.dosage}
                                                        onChange={(e) =>
                                                            handleMedicineChange(index, e)
                                                        }
                                                    />

                                                </div>

                                                <div className="col-md-2">

                                                    <label className="form-label">

                                                        Frequency

                                                    </label>

                                                    <input
                                                        className="form-control"
                                                        name="frequency"
                                                        value={item.frequency}
                                                        onChange={(e) =>
                                                            handleMedicineChange(index, e)
                                                        }
                                                    />

                                                </div>

                                                <div className="col-md-2">

                                                    <label className="form-label">

                                                        Duration

                                                    </label>

                                                    <input
                                                        className="form-control"
                                                        name="duration"
                                                        value={item.duration}
                                                        onChange={(e) =>
                                                            handleMedicineChange(index, e)
                                                        }
                                                    />

                                                </div>

                                                <div className="col-md-3">

                                                    <label className="form-label">

                                                        Instructions

                                                    </label>

                                                    <input
                                                        className="form-control"
                                                        name="instructions"
                                                        value={item.instructions}
                                                        onChange={(e) =>
                                                            handleMedicineChange(index, e)
                                                        }
                                                    />

                                                </div>

                                            </div>

                                            <div className="mt-3">

                                                <button
                                                    type="button"
                                                    className="btn btn-danger"
                                                    onClick={() =>
                                                        removeMedicine(index)
                                                    }
                                                >

                                                    Remove Medicine

                                                </button>

                                            </div>

                                        </div>

                                    </div>

                                ))

                            }

                            <button
                                type="button"
                                className="btn btn-secondary mb-4"
                                onClick={addMedicine}
                            >

                                + Add Medicine

                            </button>

                            <div>

                                <button
                                    type="submit"
                                    className="btn btn-success me-2"
                                >

                                    Save Prescription

                                </button>

                                <button
                                    type="button"
                                    className="btn btn-outline-secondary"
                                    onClick={() =>
                                        navigate("/doctor/prescriptions")
                                    }
                                >

                                    Cancel

                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            </div>

        </DoctorLayout>

    );

}

export default WritePrescription;
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function PatientForm({
    initialData,
    onSave,
    buttonText = "Save Patient",
    onCancel
}) {

    const navigate = useNavigate();

    const [patient, setPatient] = useState({

        fullName: "",
        email: "",
        password: "",
        mobile: "",
        address: "",
        dateOfBirth: "",
        gender: "",
        bloodGroup: "",
        emergencyContact: "",
        allergies: ""

    });

    useEffect(() => {

        if (initialData) {

            setPatient({

                fullName: initialData.fullName || "",
                email: initialData.email || "",
                password: "",
                mobile: initialData.mobile || "",
                address: initialData.address || "",
                dateOfBirth: initialData.dateOfBirth || "",
                gender: initialData.gender || "",
                bloodGroup: initialData.bloodGroup || "",
                emergencyContact: initialData.emergencyContact || "",
                allergies: initialData.allergies || ""

            });

        }

    }, [initialData]);

    const handleChange = (e) => {

        const { name, value } = e.target;

        setPatient(prev => ({

            ...prev,

            [name]: value

        }));

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        await onSave(patient);

    };

    return (

        <div className="card shadow">

            <div className="card-header">

                <h4>{buttonText}</h4>

            </div>

            <div className="card-body">

                <form onSubmit={handleSubmit}>

                    <div className="row">

                        <div className="col-md-6 mb-3">

                            <label className="form-label">
                                Full Name
                            </label>

                            <input
                                type="text"
                                name="fullName"
                                className="form-control"
                                value={patient.fullName}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="col-md-6 mb-3">

                            <label className="form-label">
                                Email
                            </label>

                            <input
                                type="email"
                                name="email"
                                className="form-control"
                                value={patient.email}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="col-md-6 mb-3">

                            <label className="form-label">
                                Password {initialData && "(Leave blank to keep existing)"}
                            </label>

                            <input
                                type="password"
                                name="password"
                                className="form-control"
                                value={patient.password}
                                onChange={handleChange}
                            />

                        </div>

                        <div className="col-md-6 mb-3">

                            <label className="form-label">
                                Mobile
                            </label>

                            <input
                                type="text"
                                name="mobile"
                                className="form-control"
                                value={patient.mobile}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="col-md-12 mb-3">

                            <label className="form-label">
                                Address
                            </label>

                            <textarea
                                name="address"
                                className="form-control"
                                rows="2"
                                value={patient.address}
                                onChange={handleChange}
                            />

                        </div>

                        <div className="col-md-4 mb-3">

                            <label className="form-label">
                                Date Of Birth
                            </label>

                            <input
                                type="date"
                                name="dateOfBirth"
                                className="form-control"
                                value={patient.dateOfBirth}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="col-md-4 mb-3">

                            <label className="form-label">
                                Gender
                            </label>

                            <select
                                name="gender"
                                className="form-select"
                                value={patient.gender}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select Gender</option>
                                <option value="MALE">Male</option>
                                <option value="FEMALE">Female</option>
                                <option value="OTHER">Other</option>
                            </select>

                        </div>

                        <div className="col-md-4 mb-3">

                            <label className="form-label">
                                Blood Group
                            </label>

                            <select
                                name="bloodGroup"
                                className="form-select"
                                value={patient.bloodGroup}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select Blood Group</option>
                                <option value="A_POSITIVE">A+</option>
                                <option value="A_NEGATIVE">A-</option>
                                <option value="B_POSITIVE">B+</option>
                                <option value="B_NEGATIVE">B-</option>
                                <option value="O_POSITIVE">O+</option>
                                <option value="O_NEGATIVE">O-</option>
                                <option value="AB_POSITIVE">AB+</option>
                                <option value="AB_NEGATIVE">AB-</option>
                            </select>

                        </div>

                        <div className="col-md-6 mb-3">

                            <label className="form-label">
                                Emergency Contact
                            </label>

                            <input
                                type="text"
                                name="emergencyContact"
                                className="form-control"
                                value={patient.emergencyContact}
                                onChange={handleChange}
                            />

                        </div>

                        <div className="col-md-6 mb-3">

                            <label className="form-label">
                                Allergies
                            </label>

                            <input
                                type="text"
                                name="allergies"
                                className="form-control"
                                value={patient.allergies}
                                onChange={handleChange}
                            />

                        </div>

                    </div>

                    <button
                        type="submit"
                        className="btn btn-success me-2"
                    >
                        {buttonText}
                    </button>

                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => {

                            if (onCancel) {
                                onCancel();
                            } else {
                                navigate("/patients");
                            }

                        }}
                    >
                        Cancel
                    </button>

                </form>

            </div>

        </div>

    );

}

export default PatientForm;
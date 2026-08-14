import { useEffect, useState } from "react";

function PharmacistForm({
    initialData,
    onSave,
    buttonText
}) {

    const [formData, setFormData] = useState({

        user: {

            fullName: "",

            email: "",

            password: "",

            mobile: "",

            address: "",

            role: "PHARMACIST"

        },

        qualification: "",

        licenseNumber: "",

        experience: "",

        counterNumber: ""

    });

    useEffect(() => {

        if (initialData) {

            setFormData({

                user: {

                    fullName:
                        initialData.user?.fullName || "",

                    email:
                        initialData.user?.email || "",

                    password: "",

                    mobile:
                        initialData.user?.mobile || "",

                    address:
                        initialData.user?.address || "",

                    role: "PHARMACIST"

                },

                qualification:
                    initialData.qualification || "",

                licenseNumber:
                    initialData.licenseNumber || "",

                experience:
                    initialData.experience || "",

                counterNumber:
                    initialData.counterNumber || ""

            });

        }

    }, [initialData]);



    const handleUserChange = (e) => {

        const { name, value } = e.target;

        setFormData({

            ...formData,

            user: {

                ...formData.user,

                [name]: value

            }

        });

    };



    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData({

            ...formData,

            [name]: value

        });

    };



    const handleSubmit = (e) => {

        e.preventDefault();

        onSave(formData);

    };



    return (

        <div className="container mt-4">

            <div className="card shadow">

                <div className="card-header bg-primary text-white">

                    <h3>Pharmacist Details</h3>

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
                                    className="form-control"
                                    name="fullName"
                                    value={formData.user.fullName}
                                    onChange={handleUserChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">
                                    Email
                                </label>

                                <input
                                    type="email"
                                    className="form-control"
                                    name="email"
                                    value={formData.user.email}
                                    onChange={handleUserChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">
                                    Password
                                </label>

                                <input
                                    type="password"
                                    className="form-control"
                                    name="password"
                                    value={formData.user.password}
                                    onChange={handleUserChange}
                                    placeholder={
                                        initialData
                                            ? "Leave blank to keep old password"
                                            : ""
                                    }
                                    required={!initialData}
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">
                                    Mobile
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="mobile"
                                    value={formData.user.mobile}
                                    onChange={handleUserChange}
                                    required
                                />
                            </div>

                            <div className="col-md-12 mb-3">
                                <label className="form-label">
                                    Address
                                </label>

                                <textarea
                                    className="form-control"
                                    name="address"
                                    value={formData.user.address}
                                    onChange={handleUserChange}
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">
                                    Qualification
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="qualification"
                                    value={formData.qualification}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">
                                    License Number
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="licenseNumber"
                                    value={formData.licenseNumber}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">
                                    Experience (Years)
                                </label>

                                <input
                                    type="number"
                                    className="form-control"
                                    name="experience"
                                    value={formData.experience}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">
                                    Counter Number
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="counterNumber"
                                    value={formData.counterNumber}
                                    onChange={handleChange}
                                />
                            </div>

                        </div>

                        <button
                            type="submit"
                            className="btn btn-success"
                        >
                            {buttonText}
                        </button>

                    </form>

                </div>

            </div>

        </div>

    );
}

export default PharmacistForm;
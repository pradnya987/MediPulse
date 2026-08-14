import { useEffect, useState } from "react";

import DoctorLayout from "../../components/DoctorLayout";

import { getDoctorById } from "../../services/doctorService";

function Profile() {

    const [doctor, setDoctor] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadProfile();

    }, []);

    const loadProfile = async () => {

        try {

            const doctorId =
                localStorage.getItem("userId");

            const data =
                await getDoctorById(doctorId);

            console.log(data);

            setDoctor(data);

        } catch (error) {

            console.error(error);

            alert("Unable to load profile.");

        } finally {

            setLoading(false);

        }

    };

        if (loading) {

        return (

            <DoctorLayout>

                <div className="text-center mt-5">

                    Loading...

                </div>

            </DoctorLayout>

        );

    }

    if (!doctor) {

        return (

            <DoctorLayout>

                <div className="alert alert-danger">

                    Doctor profile not found.

                </div>

            </DoctorLayout>

        );

    }

    return (

        <DoctorLayout>

            <div className="container">

                <div className="card shadow">

                    <div className="card-header bg-primary text-white">

                        <h3 className="mb-0">

                            My Profile

                        </h3>

                    </div>

                    <div className="card-body">

                        <div className="row">

                            <div className="col-md-6 mb-3">

                                <strong>Doctor ID :</strong>

                                <p>{doctor.userId}</p>

                            </div>

                            <div className="col-md-6 mb-3">

                                <strong>Full Name :</strong>

                                <p>{doctor.user.fullName}</p>

                            </div>

                            <div className="col-md-6 mb-3">

                                <strong>Email :</strong>

                                <p>{doctor.user.email}</p>

                            </div>

                            <div className="col-md-6 mb-3">

                                <strong>Mobile :</strong>

                                <p>{doctor.user.mobile}</p>

                            </div>

                            <div className="col-md-12 mb-3">

                                <strong>Address :</strong>

                                <p>{doctor.user.address}</p>

                            </div>

                            <div className="col-md-6 mb-3">

                                <strong>Department :</strong>

                                <p>{doctor.department}</p>

                            </div>

                                                        <div className="col-md-6 mb-3">

                                <strong>Specialization :</strong>

                                <p>{doctor.specialization}</p>

                            </div>

                            <div className="col-md-6 mb-3">

                                <strong>Qualification :</strong>

                                <p>{doctor.qualification}</p>

                            </div>

                            <div className="col-md-6 mb-3">

                                <strong>Experience :</strong>

                                <p>{doctor.experience} Years</p>

                            </div>

                            <div className="col-md-6 mb-3">

                                <strong>Consultation Fee :</strong>

                                <p>₹ {doctor.consultationFee}</p>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </DoctorLayout>

    );

}

export default Profile;

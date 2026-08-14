import { useEffect, useState } from "react";

import ReceptionistLayout from "../../layouts/ReceptionistLayout";

import { getReceptionistById } from "../../services/receptionistService";

function Profile() {

    const [receptionist, setReceptionist] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadProfile();

    }, []);

    const loadProfile = async () => {

        try {

            const receptionistId =
                localStorage.getItem("userId");

            const data =
                await getReceptionistById(receptionistId);

            console.log(data);

            setReceptionist(data);

        } catch (error) {

            console.error(error);

            alert("Unable to load profile.");

        } finally {

            setLoading(false);

        }

    };

        if (loading) {

        return (

            <ReceptionistLayout>

                <div className="text-center mt-5">

                    Loading...

                </div>

            </ReceptionistLayout>

        );

    }

    if (!receptionist) {

        return (

            <ReceptionistLayout>

                <div className="alert alert-danger">

                    Receptionist profile not found.

                </div>

            </ReceptionistLayout>

        );

    }

    return (

        <ReceptionistLayout>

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

                                <strong>Receptionist ID :</strong>

                                <p>{receptionist.userId}</p>

                            </div>

                            <div className="col-md-6 mb-3">

                                <strong>Full Name :</strong>

                                <p>{receptionist.user.fullName}</p>

                            </div>

                            <div className="col-md-6 mb-3">

                                <strong>Email :</strong>

                                <p>{receptionist.user.email}</p>

                            </div>

                            <div className="col-md-6 mb-3">

                                <strong>Mobile :</strong>

                                <p>{receptionist.user.mobile}</p>

                            </div>

                            <div className="col-md-12 mb-3">

                                <strong>Address :</strong>

                                <p>{receptionist.user.address}</p>

                            </div>

                            <div className="col-md-6 mb-3">

                                <strong>Shift :</strong>

                                <p>{receptionist.shift}</p>

                            </div>

                            <div className="col-md-6 mb-3">

                                <strong>Counter Number :</strong>

                                <p>{receptionist.counterNumber}</p>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </ReceptionistLayout>

    );

}

export default Profile;
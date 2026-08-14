import { useEffect, useState } from "react";
import AdminLayout from "../../layouts/AdminLayout";
import api from "../../services/api";

function Profile() {

    const [admin, setAdmin] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {

        try {

            const response = await api.get("/admin/profile");

            setAdmin(response.data);

        } catch (error) {

            console.error(error);

            alert("Failed to load profile.");

        } finally {

            setLoading(false);

        }

    };

    if (loading) {

        return (

            <AdminLayout>

                <div className="d-flex justify-content-center align-items-center"
                    style={{ minHeight: "70vh" }}>

                    <div className="text-center">

                        <div
                            className="spinner-border text-primary"
                            role="status"
                            style={{ width: "3rem", height: "3rem" }}
                        >
                        </div>

                        <p className="mt-3 text-muted">
                            Loading profile...
                        </p>

                    </div>

                </div>

            </AdminLayout>

        );

    }

    if (!admin) {

        return (

            <AdminLayout>

                <div className="alert alert-danger">
                    Unable to load administrator profile.
                </div>

            </AdminLayout>

        );

    }

    return (

        <AdminLayout>

            <div className="container-fluid">

                {/* Page Heading */}

                <div className="d-flex justify-content-between align-items-center mb-4">

                    <div>

                        <h2 className="fw-bold mb-1">
                            My Profile
                        </h2>

                        <p className="text-muted mb-0">
                            Manage and view your administrator account information
                        </p>

                    </div>

                </div>


                {/* Profile Header Card */}

                <div
                    className="card border-0 shadow-sm mb-4"
                    style={{
                        borderRadius: "15px",
                        overflow: "hidden"
                    }}
                >

                    <div
                        style={{
                            height: "120px",
                            background:
                                "linear-gradient(135deg, #0d6efd, #084298)"
                        }}
                    >
                    </div>


                    <div className="card-body px-4 pb-4">

                        <div
                            className="d-flex flex-column flex-md-row align-items-center align-items-md-end"
                            style={{ marginTop: "-55px" }}
                        >

                            {/* Avatar */}

                            <div
                                className="rounded-circle bg-white shadow d-flex align-items-center justify-content-center"
                                style={{
                                    width: "110px",
                                    height: "110px",
                                    fontSize: "45px",
                                    border: "5px solid white"
                                }}
                            >
                                👨‍💼
                            </div>


                            {/* Name */}

                            <div className="ms-md-4 mt-3 mt-md-0 flex-grow-1">

                                <h3 className="fw-bold mb-1">
                                    {admin.fullName}
                                </h3>

                                <p className="text-muted mb-2">
                                    Administrator
                                </p>

                            </div>


                            {/* Status */}

                            <div className="mt-3 mt-md-0">

                                {admin.active ? (

                                    <span className="badge bg-success px-3 py-2 rounded-pill">
                                        <span className="me-1">●</span>
                                        Active Account
                                    </span>

                                ) : (

                                    <span className="badge bg-danger px-3 py-2 rounded-pill">
                                        <span className="me-1">●</span>
                                        Inactive Account
                                    </span>

                                )}

                            </div>

                        </div>

                    </div>

                </div>


                {/* Information Cards */}

                <div className="row g-4">


                    {/* Personal Information */}

                    <div className="col-lg-6">

                        <div
                            className="card border-0 shadow-sm h-100"
                            style={{ borderRadius: "15px" }}
                        >

                            <div className="card-body p-4">

                                <div className="d-flex align-items-center mb-4">

                                    <div
                                        className="rounded-circle bg-primary bg-opacity-10 text-primary d-flex align-items-center justify-content-center me-3"
                                        style={{
                                            width: "45px",
                                            height: "45px"
                                        }}
                                    >
                                        👤
                                    </div>

                                    <div>

                                        <h5 className="fw-bold mb-0">
                                            Personal Information
                                        </h5>

                                        <small className="text-muted">
                                            Basic administrator details
                                        </small>

                                    </div>

                                </div>


                                <div className="mb-4">

                                    <small className="text-muted d-block mb-1">
                                        FULL NAME
                                    </small>

                                    <div className="fw-semibold">
                                        {admin.fullName}
                                    </div>

                                </div>


                                <div className="mb-4">

                                    <small className="text-muted d-block mb-1">
                                        EMAIL ADDRESS
                                    </small>

                                    <div className="fw-semibold">
                                        {admin.email}
                                    </div>

                                </div>


                                <div>

                                    <small className="text-muted d-block mb-1">
                                        MOBILE NUMBER
                                    </small>

                                    <div className="fw-semibold">
                                        {admin.mobile}
                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>


                    {/* Account Information */}

                    <div className="col-lg-6">

                        <div
                            className="card border-0 shadow-sm h-100"
                            style={{ borderRadius: "15px" }}
                        >

                            <div className="card-body p-4">

                                <div className="d-flex align-items-center mb-4">

                                    <div
                                        className="rounded-circle bg-success bg-opacity-10 text-success d-flex align-items-center justify-content-center me-3"
                                        style={{
                                            width: "45px",
                                            height: "45px"
                                        }}
                                    >
                                        🔐
                                    </div>

                                    <div>

                                        <h5 className="fw-bold mb-0">
                                            Account Information
                                        </h5>

                                        <small className="text-muted">
                                            Role and account status
                                        </small>

                                    </div>

                                </div>


                                <div className="mb-4">

                                    <small className="text-muted d-block mb-1">
                                        USER ROLE
                                    </small>

                                    <span className="badge bg-primary px-3 py-2">
                                        {admin.role}
                                    </span>

                                </div>


                                <div className="mb-4">

                                    <small className="text-muted d-block mb-1">
                                        ACCOUNT STATUS
                                    </small>

                                    {admin.active ? (

                                        <span className="badge bg-success px-3 py-2">
                                            Active
                                        </span>

                                    ) : (

                                        <span className="badge bg-danger px-3 py-2">
                                            Inactive
                                        </span>

                                    )}

                                </div>


                                <div>

                                    <small className="text-muted d-block mb-1">
                                        ADDRESS
                                    </small>

                                    <div className="fw-semibold">
                                        {admin.address}
                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>


                {/* Security Information */}

                <div
                    className="card border-0 shadow-sm mt-4"
                    style={{
                        borderRadius: "15px"
                    }}
                >

                    <div className="card-body p-4">

                        <div className="d-flex align-items-center">

                            <div
                                className="rounded-circle bg-warning bg-opacity-10 text-warning d-flex align-items-center justify-content-center me-3"
                                style={{
                                    width: "50px",
                                    height: "50px",
                                    fontSize: "22px"
                                }}
                            >
                                🛡️
                            </div>

                            <div>

                                <h5 className="fw-bold mb-1">
                                    Account Security
                                </h5>

                                <p className="text-muted mb-0">
                                    Your account is protected with secure authentication.
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </AdminLayout>

    );
}

export default Profile;
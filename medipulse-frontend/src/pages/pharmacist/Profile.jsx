import { useEffect, useState } from "react";
import PharmacistLayout from "../../layouts/PharmacistLayout";
import { getPharmacistProfile } from "../../services/pharmacistService";

function Profile() {

    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {

        try {

            const userId = localStorage.getItem("userId");

            if (!userId) {
                alert("User not logged in.");
                return;
            }

            const data = await getPharmacistProfile(userId);

            setProfile(data);

        } catch (error) {

            console.error("Failed to load pharmacist profile:", error);

            alert("Unable to load profile.");

        } finally {

            setLoading(false);

        }
    };


    /* =====================================================
       LOADING
    ===================================================== */

    if (loading) {

        return (

            <PharmacistLayout>

                <div
                    className="d-flex justify-content-center align-items-center"
                    style={{
                        minHeight: "calc(100vh - 80px)",
                        background: "#f6f9fc"
                    }}
                >

                    <div className="text-center">

                        <div
                            className="spinner-border text-primary mb-3"
                            style={{
                                width: "3rem",
                                height: "3rem"
                            }}
                        >
                        </div>

                        <h5 className="text-muted">
                            Loading Profile...
                        </h5>

                    </div>

                </div>

            </PharmacistLayout>
        );
    }


    if (!profile) {

        return (

            <PharmacistLayout>

                <div
                    className="d-flex justify-content-center align-items-center"
                    style={{
                        minHeight: "500px",
                        background: "#f6f9fc"
                    }}
                >

                    <div className="text-center">

                        <div style={{ fontSize: "50px" }}>
                            👤
                        </div>

                        <h4 className="fw-bold mt-3">
                            Profile Not Found
                        </h4>

                        <p className="text-muted">
                            Unable to load pharmacist information.
                        </p>

                    </div>

                </div>

            </PharmacistLayout>
        );
    }


    const user = profile.user || {};


    return (

        <PharmacistLayout>

            <div
                style={{
                    background: "#f6f9fc",
                    minHeight: "calc(100vh - 70px)",
                    padding: "30px"
                }}
            >

                <div className="container-fluid">


                    {/* =====================================================
                        PROFILE HEADER
                    ===================================================== */}

                    <div
                        className="card border-0 shadow-sm mb-4"
                        style={{
                            borderRadius: "18px",
                            overflow: "hidden"
                        }}
                    >

                        <div
                            style={{
                                background:
                                    "linear-gradient(135deg, #1268d8, #084298)",
                                padding: "30px 35px",
                                color: "white"
                            }}
                        >

                            <div className="row align-items-center">

                                <div className="col-lg-8">

                                    <div
                                        className="d-flex align-items-center"
                                    >

                                        {/* PROFILE ICON */}

                                        <div
                                            style={{
                                                width: "75px",
                                                height: "75px",
                                                minWidth: "75px",
                                                borderRadius: "20px",
                                                background:
                                                    "rgba(255,255,255,0.18)",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                fontSize: "40px",
                                                marginRight: "20px"
                                            }}
                                        >
                                            👨‍⚕️
                                        </div>


                                        <div>

                                            <h2
                                                className="fw-bold mb-1"
                                                style={{
                                                    fontSize: "30px"
                                                }}
                                            >
                                                My Profile
                                            </h2>

                                            <p
                                                className="mb-0"
                                                style={{
                                                    opacity: 0.85,
                                                    fontSize: "15px"
                                                }}
                                            >
                                                Manage and view your pharmacist
                                                account information.
                                            </p>

                                        </div>

                                    </div>

                                </div>


                                {/* ACTIVE STATUS */}

                                <div
                                    className="col-lg-4 text-lg-end mt-3 mt-lg-0"
                                >

                                    <div
                                        style={{
                                            display: "inline-flex",
                                            alignItems: "center",
                                            gap: "8px",
                                            background:
                                                "rgba(255,255,255,0.15)",
                                            padding: "10px 18px",
                                            borderRadius: "30px",
                                            fontSize: "14px",
                                            fontWeight: "600"
                                        }}
                                    >

                                        <span
                                            style={{
                                                width: "9px",
                                                height: "9px",
                                                borderRadius: "50%",
                                                background: "#45e28b"
                                            }}
                                        >
                                        </span>

                                        Active Pharmacist

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>


                    {/* =====================================================
                        PROFILE CONTENT
                    ===================================================== */}

                    <div className="row g-4">


                        {/* =================================================
                            PERSONAL INFORMATION
                        ================================================= */}

                        <div className="col-lg-7">

                            <div
                                className="card border-0 shadow-sm h-100"
                                style={{
                                    borderRadius: "18px"
                                }}
                            >

                                <div className="card-body p-4">


                                    <div className="mb-4">

                                        <h4
                                            className="fw-bold mb-1"
                                            style={{
                                                color: "#172b4d"
                                            }}
                                        >
                                            Personal Information
                                        </h4>

                                        <p className="text-muted mb-0">
                                            Your basic account information
                                        </p>

                                    </div>


                                    {/* NAME */}

                                    <div
                                        className="d-flex align-items-center py-3"
                                        style={{
                                            borderBottom:
                                                "1px solid #e9ecef"
                                        }}
                                    >

                                        <div
                                            style={{
                                                width: "45px",
                                                height: "45px",
                                                borderRadius: "12px",
                                                background: "#eaf3ff",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                fontSize: "22px"
                                            }}
                                        >
                                            👤
                                        </div>

                                        <div className="ms-3">

                                            <small className="text-muted">
                                                FULL NAME
                                            </small>

                                            <div className="fw-bold mt-1">
                                                {user.fullName || "Not Available"}
                                            </div>

                                        </div>

                                    </div>


                                    {/* EMAIL */}

                                    <div
                                        className="d-flex align-items-center py-3"
                                        style={{
                                            borderBottom:
                                                "1px solid #e9ecef"
                                        }}
                                    >

                                        <div
                                            style={{
                                                width: "45px",
                                                height: "45px",
                                                borderRadius: "12px",
                                                background: "#eaf8f1",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                fontSize: "22px"
                                            }}
                                        >
                                            ✉️
                                        </div>

                                        <div className="ms-3">

                                            <small className="text-muted">
                                                EMAIL ADDRESS
                                            </small>

                                            <div className="fw-bold mt-1">
                                                {user.email || "Not Available"}
                                            </div>

                                        </div>

                                    </div>


                                    {/* MOBILE */}

                                    <div
                                        className="d-flex align-items-center py-3"
                                        style={{
                                            borderBottom:
                                                "1px solid #e9ecef"
                                        }}
                                    >

                                        <div
                                            style={{
                                                width: "45px",
                                                height: "45px",
                                                borderRadius: "12px",
                                                background: "#fff4dc",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                fontSize: "22px"
                                            }}
                                        >
                                            📱
                                        </div>

                                        <div className="ms-3">

                                            <small className="text-muted">
                                                MOBILE NUMBER
                                            </small>

                                            <div className="fw-bold mt-1">
                                                {user.mobile || "Not Available"}
                                            </div>

                                        </div>

                                    </div>


                                    {/* ADDRESS */}

                                    <div
                                        className="d-flex align-items-center py-3"
                                    >

                                        <div
                                            style={{
                                                width: "45px",
                                                height: "45px",
                                                borderRadius: "12px",
                                                background: "#f3edff",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                fontSize: "22px"
                                            }}
                                        >
                                            📍
                                        </div>

                                        <div className="ms-3">

                                            <small className="text-muted">
                                                ADDRESS
                                            </small>

                                            <div className="fw-bold mt-1">
                                                {user.address || "Not Available"}
                                            </div>

                                        </div>

                                    </div>

                                </div>

                            </div>

                        </div>


                        {/* =================================================
                            PROFESSIONAL INFORMATION
                        ================================================= */}

                        <div className="col-lg-5">

                            <div
                                className="card border-0 shadow-sm h-100"
                                style={{
                                    borderRadius: "18px"
                                }}
                            >

                                <div className="card-body p-4">


                                    <div className="mb-4">

                                        <h4
                                            className="fw-bold mb-1"
                                            style={{
                                                color: "#172b4d"
                                            }}
                                        >
                                            Professional Information
                                        </h4>

                                        <p className="text-muted mb-0">
                                            Pharmacist professional details
                                        </p>

                                    </div>


                                    {/* LICENSE */}

                                    <div
                                        style={{
                                            background: "#f1f7ff",
                                            borderRadius: "14px",
                                            padding: "18px",
                                            marginBottom: "15px"
                                        }}
                                    >

                                        <div
                                            className="d-flex align-items-center"
                                        >

                                            <div
                                                style={{
                                                    fontSize: "28px"
                                                }}
                                            >
                                                🪪
                                            </div>

                                            <div className="ms-3">

                                                <small className="text-muted">
                                                    LICENSE NUMBER
                                                </small>

                                                <div
                                                    className="fw-bold mt-1"
                                                    style={{
                                                        color: "#1268d8"
                                                    }}
                                                >
                                                    {profile.licenseNumber ||
                                                        "Not Available"}
                                                </div>

                                            </div>

                                        </div>

                                    </div>


                                    {/* QUALIFICATION */}

                                    <div
                                        style={{
                                            background: "#f3fbf7",
                                            borderRadius: "14px",
                                            padding: "18px",
                                            marginBottom: "15px"
                                        }}
                                    >

                                        <div
                                            className="d-flex align-items-center"
                                        >

                                            <div
                                                style={{
                                                    fontSize: "28px"
                                                }}
                                            >
                                                🎓
                                            </div>

                                            <div className="ms-3">

                                                <small className="text-muted">
                                                    QUALIFICATION
                                                </small>

                                                <div className="fw-bold mt-1">
                                                    {profile.qualification ||
                                                        "Not Available"}
                                                </div>

                                            </div>

                                        </div>

                                    </div>


                                    {/* EXPERIENCE */}

                                    <div
                                        style={{
                                            background: "#fff8e8",
                                            borderRadius: "14px",
                                            padding: "18px",
                                            marginBottom: "15px"
                                        }}
                                    >

                                        <div
                                            className="d-flex align-items-center"
                                        >

                                            <div
                                                style={{
                                                    fontSize: "28px"
                                                }}
                                            >
                                                💼
                                            </div>

                                            <div className="ms-3">

                                                <small className="text-muted">
                                                    EXPERIENCE
                                                </small>

                                                <div className="fw-bold mt-1">
                                                    {profile.experience ?? 0} Years
                                                </div>

                                            </div>

                                        </div>

                                    </div>


                                    {/* COUNTER */}

                                    <div
                                        style={{
                                            background: "#f7f3ff",
                                            borderRadius: "14px",
                                            padding: "18px"
                                        }}
                                    >

                                        <div
                                            className="d-flex align-items-center"
                                        >

                                            <div
                                                style={{
                                                    fontSize: "28px"
                                                }}
                                            >
                                                🏥
                                            </div>

                                            <div className="ms-3">

                                                <small className="text-muted">
                                                    COUNTER NUMBER
                                                </small>

                                                <div className="fw-bold mt-1">
                                                    {profile.counterNumber ||
                                                        "Not Assigned"}
                                                </div>

                                            </div>

                                        </div>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>


                    {/* =====================================================
                        ACCOUNT INFORMATION
                    ===================================================== */}

                    <div
                        className="card border-0 shadow-sm mt-4"
                        style={{
                            borderRadius: "18px"
                        }}
                    >

                        <div className="card-body p-4">

                            <div className="row align-items-center">


                                <div className="col-md-8">

                                    <h5
                                        className="fw-bold mb-1"
                                        style={{
                                            color: "#172b4d"
                                        }}
                                    >
                                        🔐 Account Information
                                    </h5>

                                    <p className="text-muted mb-0">
                                        Your MediPulse account is protected
                                        with role-based access.
                                    </p>

                                </div>


                                <div className="col-md-4 text-md-end mt-3 mt-md-0">

                                    <span
                                        className="badge"
                                        style={{
                                            background: "#eaf8f1",
                                            color: "#15945c",
                                            padding: "10px 16px",
                                            borderRadius: "20px",
                                            fontSize: "13px"
                                        }}
                                    >
                                        ✓ {user.role || "PHARMACIST"}
                                    </span>

                                </div>

                            </div>

                        </div>

                    </div>


                    {/* =====================================================
                        FOOTER
                    ===================================================== */}

                    <div
                        className="text-center mt-4"
                        style={{
                            color: "#8a99a8",
                            fontSize: "13px"
                        }}
                    >
                        MediPulse Pharmacy Management System
                        &nbsp;•&nbsp;
                        Secure &amp; Paperless Healthcare
                    </div>

                </div>

            </div>

        </PharmacistLayout>
    );
}

export default Profile;
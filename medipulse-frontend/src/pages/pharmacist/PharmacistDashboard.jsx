import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PharmacistLayout from "../../layouts/PharmacistLayout";
import api from "../../services/api";

function PharmacistDashboard() {

    const navigate = useNavigate();

    const [stats, setStats] = useState({
        totalMedicines: 0,
        totalPrescriptions: 0,
        lowStockMedicines: 0
    });

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        fetchDashboard();

    }, []);


    const fetchDashboard = async () => {

        try {

            const response = await api.get("/pharmacists/dashboard");

            setStats(response.data);

        } catch (error) {

            console.error("Failed to load pharmacist dashboard", error);

        } finally {

            setLoading(false);

        }

    };


    if (loading) {

        return (

            <PharmacistLayout>

                <div
                    className="d-flex justify-content-center align-items-center"
                    style={{ minHeight: "500px" }}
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
                            Loading Pharmacy Dashboard...
                        </h5>

                    </div>

                </div>

            </PharmacistLayout>

        );

    }


    return (

        <PharmacistLayout>

            <div
                style={{
                    background: "#f6f9fc",
                    minHeight: "calc(100vh - 70px)",
                    padding: "30px"
                }}
            >

                {/* =====================================================
                    WELCOME HEADER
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
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "15px"
                                    }}
                                >

                                    <div
                                        style={{
                                            width: "58px",
                                            height: "58px",
                                            borderRadius: "15px",
                                            background:
                                                "rgba(255,255,255,0.18)",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            fontSize: "32px"
                                        }}
                                    >
                                        💊
                                    </div>

                                    <div>

                                        <h2
                                            className="fw-bold mb-1"
                                            style={{
                                                fontSize: "28px"
                                            }}
                                        >
                                            Pharmacy Dashboard
                                        </h2>

                                        <p
                                            className="mb-0"
                                            style={{
                                                opacity: 0.85,
                                                fontSize: "15px"
                                            }}
                                        >
                                            Manage prescriptions, medicines
                                            and pharmacy billing efficiently.
                                        </p>

                                    </div>

                                </div>

                            </div>


                            <div className="col-lg-4 text-lg-end mt-3 mt-lg-0">

                                <div
                                    style={{
                                        display: "inline-flex",
                                        alignItems: "center",
                                        gap: "8px",
                                        background:
                                            "rgba(255,255,255,0.15)",
                                        padding: "10px 16px",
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
                                    ></span>

                                    Pharmacy System Online

                                </div>

                            </div>

                        </div>

                    </div>

                </div>


                {/* =====================================================
                    STATISTICS
                ===================================================== */}

                <div className="row g-4 mb-4">


                    {/* TOTAL MEDICINES */}

                    <div className="col-md-4">

                        <div
                            className="card border-0 shadow-sm h-100"
                            style={{
                                borderRadius: "16px"
                            }}
                        >

                            <div className="card-body p-4">

                                <div
                                    className="d-flex justify-content-between align-items-start"
                                >

                                    <div>

                                        <p
                                            className="text-muted mb-2"
                                            style={{
                                                fontSize: "14px",
                                                fontWeight: "600"
                                            }}
                                        >
                                            TOTAL MEDICINES
                                        </p>

                                        <h2
                                            className="fw-bold mb-1"
                                            style={{
                                                color: "#1268d8",
                                                fontSize: "34px"
                                            }}
                                        >
                                            {stats.totalMedicines}
                                        </h2>

                                        <small className="text-muted">
                                            Medicines in inventory
                                        </small>

                                    </div>


                                    <div
                                        style={{
                                            width: "55px",
                                            height: "55px",
                                            borderRadius: "14px",
                                            background: "#eaf3ff",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            fontSize: "28px"
                                        }}
                                    >
                                        💊
                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>


                    {/* PRESCRIPTIONS */}

                    <div className="col-md-4">

                        <div
                            className="card border-0 shadow-sm h-100"
                            style={{
                                borderRadius: "16px"
                            }}
                        >

                            <div className="card-body p-4">

                                <div
                                    className="d-flex justify-content-between align-items-start"
                                >

                                    <div>

                                        <p
                                            className="text-muted mb-2"
                                            style={{
                                                fontSize: "14px",
                                                fontWeight: "600"
                                            }}
                                        >
                                            PRESCRIPTIONS
                                        </p>

                                        <h2
                                            className="fw-bold mb-1"
                                            style={{
                                                color: "#15945c",
                                                fontSize: "34px"
                                            }}
                                        >
                                            {stats.totalPrescriptions}
                                        </h2>

                                        <small className="text-muted">
                                            Available for dispensing
                                        </small>

                                    </div>


                                    <div
                                        style={{
                                            width: "55px",
                                            height: "55px",
                                            borderRadius: "14px",
                                            background: "#eaf8f1",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            fontSize: "28px"
                                        }}
                                    >
                                        📋
                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>


                    {/* LOW STOCK */}

                    <div className="col-md-4">

                        <div
                            className="card border-0 shadow-sm h-100"
                            style={{
                                borderRadius: "16px"
                            }}
                        >

                            <div className="card-body p-4">

                                <div
                                    className="d-flex justify-content-between align-items-start"
                                >

                                    <div>

                                        <p
                                            className="text-muted mb-2"
                                            style={{
                                                fontSize: "14px",
                                                fontWeight: "600"
                                            }}
                                        >
                                            LOW STOCK
                                        </p>

                                        <h2
                                            className="fw-bold mb-1"
                                            style={{
                                                color:
                                                    stats.lowStockMedicines > 0
                                                        ? "#dc3545"
                                                        : "#15945c",
                                                fontSize: "34px"
                                            }}
                                        >
                                            {stats.lowStockMedicines}
                                        </h2>

                                        <small className="text-muted">

                                            {stats.lowStockMedicines > 0
                                                ? "Medicines need attention"
                                                : "Inventory looks good"}

                                        </small>

                                    </div>


                                    <div
                                        style={{
                                            width: "55px",
                                            height: "55px",
                                            borderRadius: "14px",
                                            background:
                                                stats.lowStockMedicines > 0
                                                    ? "#fff0f1"
                                                    : "#eaf8f1",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            fontSize: "28px"
                                        }}
                                    >
                                        ⚠️
                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>


                {/* =====================================================
                    QUICK ACTIONS + PHARMACY WORKFLOW
                ===================================================== */}

                <div className="row g-4">


                    {/* QUICK ACTIONS */}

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
                                        Quick Actions
                                    </h4>

                                    <p className="text-muted mb-0">
                                        Frequently used pharmacy operations
                                    </p>

                                </div>


                                <div className="row g-3">


                                    {/* PRESCRIPTIONS */}

                                    <div className="col-md-6">

                                        <button
                                            onClick={() =>
                                                navigate(
                                                    "/pharmacist/prescriptions"
                                                )
                                            }
                                            className="w-100 text-start border-0"
                                            style={{
                                                background: "#f1f7ff",
                                                borderRadius: "14px",
                                                padding: "18px",
                                                transition:
                                                    "all 0.2s ease"
                                            }}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.transform =
                                                    "translateY(-3px)";
                                                e.currentTarget.style.boxShadow =
                                                    "0 7px 18px rgba(18,104,216,0.12)";
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.transform =
                                                    "translateY(0)";
                                                e.currentTarget.style.boxShadow =
                                                    "none";
                                            }}
                                        >

                                            <div
                                                style={{
                                                    fontSize: "28px",
                                                    marginBottom: "8px"
                                                }}
                                            >
                                                📋
                                            </div>

                                            <h6 className="fw-bold mb-1">
                                                View Prescriptions
                                            </h6>

                                            <small className="text-muted">
                                                Check patient prescriptions
                                            </small>

                                        </button>

                                    </div>


                                    {/* MEDICINES */}

                                    <div className="col-md-6">

                                        <button
                                            onClick={() =>
                                                navigate(
                                                    "/pharmacist/medicines"
                                                )
                                            }
                                            className="w-100 text-start border-0"
                                            style={{
                                                background: "#f3fbf7",
                                                borderRadius: "14px",
                                                padding: "18px",
                                                transition:
                                                    "all 0.2s ease"
                                            }}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.transform =
                                                    "translateY(-3px)";
                                                e.currentTarget.style.boxShadow =
                                                    "0 7px 18px rgba(21,148,92,0.12)";
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.transform =
                                                    "translateY(0)";
                                                e.currentTarget.style.boxShadow =
                                                    "none";
                                            }}
                                        >

                                            <div
                                                style={{
                                                    fontSize: "28px",
                                                    marginBottom: "8px"
                                                }}
                                            >
                                                💊
                                            </div>

                                            <h6 className="fw-bold mb-1">
                                                Medicine Inventory
                                            </h6>

                                            <small className="text-muted">
                                                Check medicine availability
                                            </small>

                                        </button>

                                    </div>


                                    {/* BILLS */}

                                    <div className="col-md-6">

                                        <button
                                            onClick={() =>
                                                navigate(
                                                    "/pharmacist/bills"
                                                )
                                            }
                                            className="w-100 text-start border-0"
                                            style={{
                                                background: "#fff8e8",
                                                borderRadius: "14px",
                                                padding: "18px",
                                                transition:
                                                    "all 0.2s ease"
                                            }}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.transform =
                                                    "translateY(-3px)";
                                                e.currentTarget.style.boxShadow =
                                                    "0 7px 18px rgba(245,159,0,0.12)";
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.transform =
                                                    "translateY(0)";
                                                e.currentTarget.style.boxShadow =
                                                    "none";
                                            }}
                                        >

                                            <div
                                                style={{
                                                    fontSize: "28px",
                                                    marginBottom: "8px"
                                                }}
                                            >
                                                🧾
                                            </div>

                                            <h6 className="fw-bold mb-1">
                                                Medicine Bills
                                            </h6>

                                            <small className="text-muted">
                                                View billing history
                                            </small>

                                        </button>

                                    </div>


                                    {/* PROFILE */}

                                    <div className="col-md-6">

                                        <button
                                            onClick={() =>
                                                navigate(
                                                    "/pharmacist/profile"
                                                )
                                            }
                                            className="w-100 text-start border-0"
                                            style={{
                                                background: "#f7f3ff",
                                                borderRadius: "14px",
                                                padding: "18px",
                                                transition:
                                                    "all 0.2s ease"
                                            }}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.transform =
                                                    "translateY(-3px)";
                                                e.currentTarget.style.boxShadow =
                                                    "0 7px 18px rgba(111,66,193,0.12)";
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.transform =
                                                    "translateY(0)";
                                                e.currentTarget.style.boxShadow =
                                                    "none";
                                            }}
                                        >

                                            <div
                                                style={{
                                                    fontSize: "28px",
                                                    marginBottom: "8px"
                                                }}
                                            >
                                                👤
                                            </div>

                                            <h6 className="fw-bold mb-1">
                                                My Profile
                                            </h6>

                                            <small className="text-muted">
                                                View pharmacist account
                                            </small>

                                        </button>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>


                    {/* PHARMACY WORKFLOW */}

                    <div className="col-lg-5">

                        <div
                            className="card border-0 shadow-sm h-100"
                            style={{
                                borderRadius: "18px"
                            }}
                        >

                            <div className="card-body p-4">

                                <h4
                                    className="fw-bold mb-1"
                                    style={{
                                        color: "#172b4d"
                                    }}
                                >
                                    Pharmacy Workflow
                                </h4>

                                <p className="text-muted mb-4">
                                    Daily dispensing process
                                </p>


                                {/* STEP 1 */}

                                <div
                                    className="d-flex align-items-center mb-4"
                                >

                                    <div
                                        style={{
                                            width: "42px",
                                            height: "42px",
                                            minWidth: "42px",
                                            borderRadius: "50%",
                                            background: "#eaf3ff",
                                            color: "#1268d8",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            fontWeight: "700"
                                        }}
                                    >
                                        1
                                    </div>

                                    <div className="ms-3">

                                        <h6 className="fw-bold mb-1">
                                            Check Prescription
                                        </h6>

                                        <small className="text-muted">
                                            Review doctor's prescription
                                        </small>

                                    </div>

                                </div>


                                {/* STEP 2 */}

                                <div
                                    className="d-flex align-items-center mb-4"
                                >

                                    <div
                                        style={{
                                            width: "42px",
                                            height: "42px",
                                            minWidth: "42px",
                                            borderRadius: "50%",
                                            background: "#eaf8f1",
                                            color: "#15945c",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            fontWeight: "700"
                                        }}
                                    >
                                        2
                                    </div>

                                    <div className="ms-3">

                                        <h6 className="fw-bold mb-1">
                                            Dispense Medicines
                                        </h6>

                                        <small className="text-muted">
                                            Verify inventory and medicines
                                        </small>

                                    </div>

                                </div>


                                {/* STEP 3 */}

                                <div
                                    className="d-flex align-items-center"
                                >

                                    <div
                                        style={{
                                            width: "42px",
                                            height: "42px",
                                            minWidth: "42px",
                                            borderRadius: "50%",
                                            background: "#fff4dc",
                                            color: "#d88a00",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            fontWeight: "700"
                                        }}
                                    >
                                        3
                                    </div>

                                    <div className="ms-3">

                                        <h6 className="fw-bold mb-1">
                                            Generate Bill
                                        </h6>

                                        <small className="text-muted">
                                            Complete medicine billing
                                        </small>

                                    </div>

                                </div>


                                {/* LOW STOCK WARNING */}

                                {stats.lowStockMedicines > 0 && (

                                    <div
                                        className="mt-4"
                                        style={{
                                            background: "#fff3f3",
                                            border:
                                                "1px solid #ffd5d5",
                                            borderRadius: "12px",
                                            padding: "14px"
                                        }}
                                    >

                                        <div
                                            className="d-flex align-items-center"
                                        >

                                            <span
                                                style={{
                                                    fontSize: "22px"
                                                }}
                                            >
                                                ⚠️
                                            </span>

                                            <div className="ms-2">

                                                <div
                                                    className="fw-bold"
                                                    style={{
                                                        color: "#c92a2a",
                                                        fontSize: "14px"
                                                    }}
                                                >
                                                    Low Stock Alert
                                                </div>

                                                <small className="text-muted">
                                                    {
                                                        stats.lowStockMedicines
                                                    }{" "}
                                                    medicine(s) need
                                                    restocking.
                                                </small>

                                            </div>

                                        </div>

                                    </div>

                                )}

                            </div>

                        </div>

                    </div>

                </div>


                {/* =====================================================
                    FOOTER NOTE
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

        </PharmacistLayout>

    );

}

export default PharmacistDashboard;
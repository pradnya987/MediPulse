import { useNavigate } from "react-router-dom";

function Home() {

    const navigate = useNavigate();

    return (

        <div style={{ fontFamily: "Arial, sans-serif" }}>

            {/* =====================================================
    PROFESSIONAL NAVBAR
===================================================== */}

<nav
    style={{
        position: "sticky",
        top: 0,
        zIndex: 1000,
        background: "rgba(255,255,255,0.98)",
        borderBottom: "1px solid #e8eef5",
        boxShadow: "0 4px 18px rgba(13,59,102,0.08)",
        backdropFilter: "blur(10px)"
    }}
>

    <div
        className="container-fluid"
        style={{
            maxWidth: "1450px",
            margin: "0 auto",
            padding: "0 5%"
        }}
    >

        <div
            style={{
                minHeight: "78px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "25px"
            }}
        >

            {/* ================= BRAND ================= */}

            <div
                onClick={() => navigate("/")}
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    cursor: "pointer",
                    minWidth: "220px"
                }}
            >

                <div
                    style={{
                        width: "46px",
                        height: "46px",
                        borderRadius: "12px",
                        background: "#eaf3ff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "28px"
                    }}
                >
                    🏥
                </div>


                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        lineHeight: "1"
                    }}
                >

                    <span
                        style={{
                            fontSize: "23px",
                            fontWeight: "800",
                            color: "#0d3b66",
                            letterSpacing: "-0.5px"
                        }}
                    >
                        MediPulse
                    </span>

                    <span
                        style={{
                            fontSize: "10px",
                            fontWeight: "700",
                            color: "#6b8196",
                            letterSpacing: "1.8px",
                            marginTop: "5px"
                        }}
                    >
                        HOSPITAL MANAGEMENT
                    </span>

                </div>

            </div>


            {/* ================= NAVIGATION ================= */}

            <div
                className="d-none d-md-flex"
                style={{
                    alignItems: "center",
                    gap: "8px"
                }}
            >

                <a
                    href="#"
                    style={{
                        textDecoration: "none",
                        color: "#1268d8",
                        fontWeight: "700",
                        padding: "10px 16px",
                        borderRadius: "9px",
                        background: "#eef6ff"
                    }}
                >
                    Home
                </a>


                <a
                    href="#services"
                    style={{
                        textDecoration: "none",
                        color: "#425466",
                        fontWeight: "600",
                        padding: "10px 16px",
                        borderRadius: "9px"
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.color = "#1268d8";
                        e.currentTarget.style.background = "#f1f7ff";
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.color = "#425466";
                        e.currentTarget.style.background = "transparent";
                    }}
                >
                    Services
                </a>


                <a
                    href="#about"
                    style={{
                        textDecoration: "none",
                        color: "#425466",
                        fontWeight: "600",
                        padding: "10px 16px",
                        borderRadius: "9px"
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.color = "#1268d8";
                        e.currentTarget.style.background = "#f1f7ff";
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.color = "#425466";
                        e.currentTarget.style.background = "transparent";
                    }}
                >
                    About Us
                </a>


                <a
                    href="#contact"
                    style={{
                        textDecoration: "none",
                        color: "#425466",
                        fontWeight: "600",
                        padding: "10px 16px",
                        borderRadius: "9px"
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.color = "#1268d8";
                        e.currentTarget.style.background = "#f1f7ff";
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.color = "#425466";
                        e.currentTarget.style.background = "transparent";
                    }}
                >
                    Contact Us
                </a>

            </div>


            {/* ================= LOGIN ================= */}

            <button
                onClick={() => navigate("/login")}
                style={{
                    border: "none",
                    padding: "11px 22px",
                    borderRadius: "10px",
                    background:
                        "linear-gradient(135deg, #1268d8, #0b56b6)",
                    color: "white",
                    fontWeight: "700",
                    fontSize: "15px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    cursor: "pointer",
                    boxShadow:
                        "0 5px 14px rgba(18,104,216,0.25)",
                    transition: "all 0.2s ease",
                    minWidth: "115px"
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.transform =
                        "translateY(-2px)";
                    e.currentTarget.style.boxShadow =
                        "0 8px 20px rgba(18,104,216,0.35)";
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.transform =
                        "translateY(0)";
                    e.currentTarget.style.boxShadow =
                        "0 5px 14px rgba(18,104,216,0.25)";
                }}
            >
                🔐 Login
            </button>

        </div>

    </div>

</nav>


            {/* =====================================================
                HERO SECTION
            ===================================================== */}

            <section
                style={{
                    minHeight: "650px",
                    backgroundImage:
                        "linear-gradient(90deg, rgba(0,35,75,0.88), rgba(0,80,160,0.45)), url('https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=2000&q=85')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    display: "flex",
                    alignItems: "center"
                }}
            >

                <div className="container">

                    <div className="row align-items-center">

                        <div className="col-lg-7 text-white">

                            <span
                                className="badge bg-info text-dark mb-3 px-3 py-2"
                                style={{ fontSize: "14px" }}
                            >
                                🏥 SMART HEALTHCARE MANAGEMENT
                            </span>

                            <h1
                                className="fw-bold"
                                style={{
                                    fontSize: "clamp(42px, 6vw, 70px)",
                                    lineHeight: "1.1"
                                }}
                            >
                                MediPulse
                                <br />
                                Hospital
                            </h1>

                            <h3
                                className="mt-3"
                                style={{
                                    fontWeight: "400"
                                }}
                            >
                                Advanced Healthcare.
                                <br />
                                Better Patient Experience.
                            </h3>

                            <p
                                className="lead mt-4"
                                style={{
                                    maxWidth: "650px",
                                    lineHeight: "1.7"
                                }}
                            >
                                A modern Hospital Management System designed
                                to connect doctors, patients, receptionists,
                                pharmacists and administrators through one
                                secure digital platform.
                            </p>

                            <div className="mt-4">

                                <button
                                    className="btn btn-primary btn-lg px-5 me-3 shadow"
                                    onClick={() => navigate("/login")}
                                >
                                    🔐 Login to Portal
                                </button>

                                <a
                                    href="#services"
                                    className="btn btn-outline-light btn-lg px-4"
                                >
                                    Explore Services
                                </a>

                            </div>

                        </div>

                    </div>

                </div>

            </section>


            {/* =====================================================
                QUICK STATS
            ===================================================== */}

            <section
                style={{
                    background: "#f8f9fa",
                    padding: "45px 0"
                }}
            >

                <div className="container">

                    <div className="row text-center">

                        <div className="col-md-3 mb-4 mb-md-0">

                            <div className="display-5 fw-bold text-primary">
                                24/7
                            </div>

                            <p className="text-muted mb-0">
                                Healthcare Support
                            </p>

                        </div>


                        <div className="col-md-3 mb-4 mb-md-0">

                            <div className="display-5 fw-bold text-success">
                                50+
                            </div>

                            <p className="text-muted mb-0">
                                Medical Professionals
                            </p>

                        </div>


                        <div className="col-md-3 mb-4 mb-md-0">

                            <div className="display-5 fw-bold text-warning">
                                1000+
                            </div>

                            <p className="text-muted mb-0">
                                Patients Served
                            </p>

                        </div>


                        <div className="col-md-3">

                            <div className="display-5 fw-bold text-danger">
                                100%
                            </div>

                            <p className="text-muted mb-0">
                                Digital Management
                            </p>

                        </div>

                    </div>

                </div>

            </section>


            {/* =====================================================
                SERVICES
            ===================================================== */}

            <section
                id="services"
                className="py-5"
                style={{
                    background: "white"
                }}
            >

                <div className="container py-4">

                    <div className="text-center mb-5">

                        <span className="text-primary fw-bold">
                            OUR SERVICES
                        </span>

                        <h2 className="fw-bold mt-2">
                            Complete Healthcare Management
                        </h2>

                        <p
                            className="text-muted mx-auto"
                            style={{
                                maxWidth: "700px"
                            }}
                        >
                            MediPulse brings all major hospital operations
                            together in one simple and secure system.
                        </p>

                    </div>


                    <div className="row g-4">


                        {/* Patient Management */}

                        <div className="col-md-6 col-lg-4">

                            <div
                                className="card h-100 border-0 shadow-sm"
                                style={{
                                    borderRadius: "15px"
                                }}
                            >

                                <div className="card-body p-4">

                                    <div
                                        className="rounded-circle bg-primary bg-opacity-10 d-flex align-items-center justify-content-center mb-3"
                                        style={{
                                            width: "65px",
                                            height: "65px",
                                            fontSize: "30px"
                                        }}
                                    >
                                        👤
                                    </div>

                                    <h5 className="fw-bold">
                                        Patient Management
                                    </h5>

                                    <p className="text-muted">
                                        Register patients, maintain patient
                                        information and easily access their
                                        healthcare records.
                                    </p>

                                </div>

                            </div>

                        </div>


                        {/* Doctor Management */}

                        <div className="col-md-6 col-lg-4">

                            <div
                                className="card h-100 border-0 shadow-sm"
                                style={{
                                    borderRadius: "15px"
                                }}
                            >

                                <div className="card-body p-4">

                                    <div
                                        className="rounded-circle bg-success bg-opacity-10 d-flex align-items-center justify-content-center mb-3"
                                        style={{
                                            width: "65px",
                                            height: "65px",
                                            fontSize: "30px"
                                        }}
                                    >
                                        👨‍⚕️
                                    </div>

                                    <h5 className="fw-bold">
                                        Doctor Management
                                    </h5>

                                    <p className="text-muted">
                                        Manage doctors, appointments,
                                        consultations and digital
                                        prescriptions.
                                    </p>

                                </div>

                            </div>

                        </div>


                        {/* Appointment */}

                        <div className="col-md-6 col-lg-4">

                            <div
                                className="card h-100 border-0 shadow-sm"
                                style={{
                                    borderRadius: "15px"
                                }}
                            >

                                <div className="card-body p-4">

                                    <div
                                        className="rounded-circle bg-danger bg-opacity-10 d-flex align-items-center justify-content-center mb-3"
                                        style={{
                                            width: "65px",
                                            height: "65px",
                                            fontSize: "30px"
                                        }}
                                    >
                                        📅
                                    </div>

                                    <h5 className="fw-bold">
                                        Appointment Management
                                    </h5>

                                    <p className="text-muted">
                                        Schedule and manage patient
                                        appointments with doctors efficiently.
                                    </p>

                                </div>

                            </div>

                        </div>


                        {/* Pharmacy */}

                        <div className="col-md-6 col-lg-4">

                            <div
                                className="card h-100 border-0 shadow-sm"
                                style={{
                                    borderRadius: "15px"
                                }}
                            >

                                <div className="card-body p-4">

                                    <div
                                        className="rounded-circle bg-warning bg-opacity-10 d-flex align-items-center justify-content-center mb-3"
                                        style={{
                                            width: "65px",
                                            height: "65px",
                                            fontSize: "30px"
                                        }}
                                    >
                                        💊
                                    </div>

                                    <h5 className="fw-bold">
                                        Pharmacy Management
                                    </h5>

                                    <p className="text-muted">
                                        Manage medicines, prescriptions,
                                        inventory and low-stock alerts.
                                    </p>

                                </div>

                            </div>

                        </div>


                        {/* Billing */}

                        <div className="col-md-6 col-lg-4">

                            <div
                                className="card h-100 border-0 shadow-sm"
                                style={{
                                    borderRadius: "15px"
                                }}
                            >

                                <div className="card-body p-4">

                                    <div
                                        className="rounded-circle bg-info bg-opacity-10 d-flex align-items-center justify-content-center mb-3"
                                        style={{
                                            width: "65px",
                                            height: "65px",
                                            fontSize: "30px"
                                        }}
                                    >
                                        💰
                                    </div>

                                    <h5 className="fw-bold">
                                        Digital Billing
                                    </h5>

                                    <p className="text-muted">
                                        Generate OPD and medicine bills with
                                        digital invoices and payment tracking.
                                    </p>

                                </div>

                            </div>

                        </div>


                        {/* Reports */}

                        <div className="col-md-6 col-lg-4">

                            <div
                                className="card h-100 border-0 shadow-sm"
                                style={{
                                    borderRadius: "15px"
                                }}
                            >

                                <div className="card-body p-4">

                                    <div
                                        className="rounded-circle bg-secondary bg-opacity-10 d-flex align-items-center justify-content-center mb-3"
                                        style={{
                                            width: "65px",
                                            height: "65px",
                                            fontSize: "30px"
                                        }}
                                    >
                                        📊
                                    </div>

                                    <h5 className="fw-bold">
                                        Reports & Analytics
                                    </h5>

                                    <p className="text-muted">
                                        Monitor appointments, revenue,
                                        medicines and overall hospital
                                        activities.
                                    </p>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </section>


            {/* =====================================================
                ABOUT
            ===================================================== */}

            <section
                id="about"
                className="py-5"
                style={{
                    background: "#f1f7ff"
                }}
            >

                <div className="container py-4">

                    <div className="row align-items-center">

                        <div className="col-lg-6 mb-4 mb-lg-0">

                            <img
                                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=85"
                                alt="Healthcare professionals"
                                className="img-fluid rounded-4 shadow"
                                style={{
                                    width: "100%",
                                    minHeight: "400px",
                                    objectFit: "cover"
                                }}
                            />

                        </div>


                        <div className="col-lg-6">

                            <span className="text-primary fw-bold">
                                ABOUT MEDIPULSE
                            </span>

                            <h2 className="fw-bold mt-2 mb-4">
                                Technology That Makes Healthcare Simpler
                            </h2>

                            <p className="text-muted">
                                MediPulse Hospital Management System is
                                designed to digitize everyday hospital
                                operations and improve coordination between
                                healthcare staff and patients.
                            </p>

                            <p className="text-muted">
                                From patient registration and doctor
                                appointments to prescriptions, pharmacy
                                inventory, billing and reports, everything
                                can be managed through one platform.
                            </p>


                            <div className="row mt-4">

                                <div className="col-6 mb-3">

                                    <div className="fw-bold">
                                        ✓ Secure Login
                                    </div>

                                    <small className="text-muted">
                                        Role-based access
                                    </small>

                                </div>


                                <div className="col-6 mb-3">

                                    <div className="fw-bold">
                                        ✓ Digital Records
                                    </div>

                                    <small className="text-muted">
                                        Paperless management
                                    </small>

                                </div>


                                <div className="col-6">

                                    <div className="fw-bold">
                                        ✓ Smart Reports
                                    </div>

                                    <small className="text-muted">
                                        Hospital analytics
                                    </small>

                                </div>


                                <div className="col-6">

                                    <div className="fw-bold">
                                        ✓ Easy Access
                                    </div>

                                    <small className="text-muted">
                                        Simple user interface
                                    </small>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </section>


            {/* =====================================================
                WHY CHOOSE US
            ===================================================== */}

            <section className="py-5">

                <div className="container py-4">

                    <div className="text-center mb-5">

                        <span className="text-primary fw-bold">
                            WHY MEDIPULSE?
                        </span>

                        <h2 className="fw-bold mt-2">
                            Built For Modern Hospitals
                        </h2>

                    </div>


                    <div className="row g-4 text-center">

                        <div className="col-md-4">

                            <div className="p-4">

                                <div
                                    style={{
                                        fontSize: "45px"
                                    }}
                                >
                                    🔒
                                </div>

                                <h5 className="fw-bold mt-3">
                                    Secure
                                </h5>

                                <p className="text-muted">
                                    Role-based access and secure
                                    authentication help protect hospital
                                    information.
                                </p>

                            </div>

                        </div>


                        <div className="col-md-4">

                            <div className="p-4">

                                <div
                                    style={{
                                        fontSize: "45px"
                                    }}
                                >
                                    ⚡
                                </div>

                                <h5 className="fw-bold mt-3">
                                    Efficient
                                </h5>

                                <p className="text-muted">
                                    Reduce manual work and manage hospital
                                    activities faster.
                                </p>

                            </div>

                        </div>


                        <div className="col-md-4">

                            <div className="p-4">

                                <div
                                    style={{
                                        fontSize: "45px"
                                    }}
                                >
                                    📱
                                </div>

                                <h5 className="fw-bold mt-3">
                                    User Friendly
                                </h5>

                                <p className="text-muted">
                                    A clean and simple interface designed for
                                    different hospital staff members.
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </section>


            {/* =====================================================
                EMERGENCY SECTION
            ===================================================== */}

            <section
                id="contact"
                className="py-5 text-white"
                style={{
                    background:
                        "linear-gradient(135deg, #0d6efd, #084298)"
                }}
            >

                <div className="container py-4">

                    <div className="row align-items-center">

                        <div className="col-lg-8">

                            <span className="badge bg-danger mb-3 px-3 py-2">
                                🚑 EMERGENCY SERVICES
                            </span>

                            <h2 className="fw-bold">
                                Need Immediate Medical Assistance?
                            </h2>

                            <p className="lead mb-0">
                                Our emergency services are available
                                24 hours a day, 7 days a week.
                            </p>

                        </div>


                        <div className="col-lg-4 text-lg-end mt-4 mt-lg-0">

                            <a
                                href="tel:+919876543210"
                                className="btn btn-light btn-lg px-4 fw-bold"
                            >
                                📞 +91 9876543210
                            </a>

                        </div>

                    </div>

                </div>

            </section>


            {/* =====================================================
                FOOTER
            ===================================================== */}

            <footer
                className="bg-dark text-white"
                style={{
                    padding: "45px 0 20px"
                }}
            >

                <div className="container">

                    <div className="row">

                        <div className="col-md-6 mb-4">

                            <h4 className="fw-bold">
                                🏥 MediPulse Hospital
                            </h4>

                            <p
                                className="text-white-50 mt-3"
                                style={{
                                    maxWidth: "500px"
                                }}
                            >
                                Smart Healthcare Management System
                                providing efficient digital solutions
                                for modern hospital operations.
                            </p>

                        </div>


                        <div className="col-md-3 mb-4">

                            <h6 className="fw-bold">
                                Quick Links
                            </h6>

                            <div className="mt-3">

                                <div className="mb-2">
                                    <a
                                        href="#services"
                                        className="text-white-50 text-decoration-none"
                                    >
                                        Services
                                    </a>
                                </div>

                                <div className="mb-2">
                                    <a
                                        href="#about"
                                        className="text-white-50 text-decoration-none"
                                    >
                                        About Us
                                    </a>
                                </div>

                                <div>
                                    <button
                                        className="btn btn-link p-0 text-white-50 text-decoration-none"
                                        onClick={() => navigate("/login")}
                                    >
                                        Login
                                    </button>
                                </div>

                            </div>

                        </div>


                        <div className="col-md-3">

                            <h6 className="fw-bold">
                                Contact
                            </h6>

                            <p className="text-white-50 mt-3 mb-2">
                                📍 Pune, Maharashtra
                            </p>

                            <p className="text-white-50 mb-2">
                                📞 +91 9876543210
                            </p>

                            <p className="text-white-50">
                                ✉ medipulse@gmail.com
                            </p>

                        </div>

                    </div>


                    <hr className="border-secondary" />


                    <div className="text-center text-white-50">

                        <small>
                            © {new Date().getFullYear()} MediPulse Hospital.
                            All Rights Reserved.
                        </small>

                    </div>

                </div>

            </footer>

        </div>

    );
}

export default Home;
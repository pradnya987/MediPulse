import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import {
    login,
    forgotPassword,
    resetPassword
} from "../../services/authService";

function Login() {

    const navigate = useNavigate();

    // =====================================================
    // LOGIN STATES
    // =====================================================

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);


    // =====================================================
    // FORGOT PASSWORD STATES
    // =====================================================

    const [showForgotPassword, setShowForgotPassword] =
        useState(false);

    const [otpSent, setOtpSent] = useState(false);

    const [otp, setOtp] = useState("");

    const [newPassword, setNewPassword] =
        useState("");

    const [confirmPassword, setConfirmPassword] =
        useState("");

    const [showNewPassword, setShowNewPassword] =
        useState(false);

    const [resetLoading, setResetLoading] =
        useState(false);


    // =====================================================
    // LOGIN
    // =====================================================

    const handleLogin = async (e) => {

        e.preventDefault();

        setLoading(true);

        try {

            const response =
                await login(email, password);

            // Save JWT and User Details
            localStorage.setItem(
                "token",
                response.token
            );

            localStorage.setItem(
                "userId",
                response.userId
            );

            localStorage.setItem(
                "fullName",
                response.fullName
            );

            localStorage.setItem(
                "email",
                response.email
            );

            localStorage.setItem(
                "role",
                response.role
            );


            console.log("Login Successful");
            console.log(response);


            // Redirect based on role
            switch (response.role) {

                case "ADMIN":
                    navigate("/admin");
                    break;

                case "DOCTOR":
                    navigate("/doctor");
                    break;

                case "PHARMACIST":
                    navigate("/pharmacist");
                    break;

                case "RECEPTIONIST":
                    navigate("/receptionist");
                    break;

                case "PATIENT":
                    navigate("/patient");
                    break;

                default:

                    Swal.fire(
                        "Error",
                        "Invalid User Role",
                        "error"
                    );
            }

        } catch (error) {

            console.error(error);

            if (error.response) {

                Swal.fire(
                    "Login Failed",
                    error.response.data?.message ||
                    "Invalid Email or Password",
                    "error"
                );

            } else {

                Swal.fire(
                    "Connection Error",
                    "Unable to connect to the server.",
                    "error"
                );
            }

        } finally {

            setLoading(false);
        }
    };


    // =====================================================
    // SEND OTP
    // =====================================================

    const handleSendOtp = async (e) => {

        e.preventDefault();

        if (!email) {

            Swal.fire(
                "Email Required",
                "Please enter your registered email address.",
                "warning"
            );

            return;
        }


        setResetLoading(true);

        try {

            await forgotPassword(email);

            setOtpSent(true);

            Swal.fire(
                "OTP Sent",
                "A password reset OTP has been sent to your registered email.",
                "success"
            );

        } catch (error) {

            console.error(error);

            if (error.response) {

                Swal.fire(
                    "Error",
                    error.response.data?.message ||
                    "Unable to send OTP.",
                    "error"
                );

            } else {

                Swal.fire(
                    "Connection Error",
                    "Unable to connect to the server.",
                    "error"
                );
            }

        } finally {

            setResetLoading(false);
        }
    };


    // =====================================================
    // RESET PASSWORD
    // =====================================================

    const handleResetPassword = async (e) => {

        e.preventDefault();


        if (!otp) {

            Swal.fire(
                "OTP Required",
                "Please enter the OTP sent to your email.",
                "warning"
            );

            return;
        }


        if (!newPassword) {

            Swal.fire(
                "Password Required",
                "Please enter your new password.",
                "warning"
            );

            return;
        }


        if (newPassword.length < 6) {

            Swal.fire(
                "Weak Password",
                "Password must contain at least 6 characters.",
                "warning"
            );

            return;
        }


        if (newPassword !== confirmPassword) {

            Swal.fire(
                "Password Mismatch",
                "New password and confirm password do not match.",
                "warning"
            );

            return;
        }


        setResetLoading(true);


        try {

            await resetPassword(
                email,
                otp,
                newPassword
            );


            Swal.fire({
                title: "Password Reset Successfully",
                text: "You can now login using your new password.",
                icon: "success",
                confirmButtonText: "Go to Login"
            });


            // Clear reset fields
            setOtp("");
            setNewPassword("");
            setConfirmPassword("");

            setOtpSent(false);

            setShowForgotPassword(false);


        } catch (error) {

            console.error(error);

            if (error.response) {

                Swal.fire(
                    "Reset Failed",
                    error.response.data?.message ||
                    "Invalid or expired OTP.",
                    "error"
                );

            } else {

                Swal.fire(
                    "Connection Error",
                    "Unable to connect to the server.",
                    "error"
                );
            }

        } finally {

            setResetLoading(false);
        }
    };


    // =====================================================
    // BACK TO LOGIN
    // =====================================================

    const handleBackToLogin = () => {

        setShowForgotPassword(false);

        setOtpSent(false);

        setOtp("");

        setNewPassword("");

        setConfirmPassword("");
    };


    // =====================================================
    // UI
    // =====================================================

    return (

        <div
            style={{
                minHeight: "100vh",
                background:
                    "linear-gradient(rgba(0, 70, 120, 0.65), rgba(0, 30, 60, 0.75)), url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=2000&q=80') center/cover no-repeat",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "30px"
            }}
        >

            <div
                className="card shadow-lg border-0"
                style={{
                    width: "100%",
                    maxWidth: "450px",
                    borderRadius: "20px",
                    overflow: "hidden"
                }}
            >

                {/* Header */}

                <div
                    className="text-center text-white p-4"
                    style={{
                        background:
                            "linear-gradient(135deg, #0d6efd, #084298)"
                    }}
                >

                    <div
                        style={{
                            fontSize: "48px"
                        }}
                    >
                        🏥
                    </div>

                    <h2 className="fw-bold mb-1">
                        MediPulse Hospital
                    </h2>

                    <p className="mb-0">
                        Hospital Management System
                    </p>

                </div>


                <div className="card-body p-4">


                    {/* ================================================= */}
                    {/* LOGIN FORM */}
                    {/* ================================================= */}

                    {!showForgotPassword && (

                        <>

                            <h4 className="text-center mb-4">
                                Welcome Back
                            </h4>


                            <form onSubmit={handleLogin}>

                                {/* Email */}

                                <div className="mb-3">

                                    <label className="form-label fw-semibold">
                                        Email Address
                                    </label>

                                    <input
                                        type="email"
                                        className="form-control form-control-lg"
                                        placeholder="Enter your email"
                                        value={email}
                                        onChange={(e) =>
                                            setEmail(e.target.value)
                                        }
                                        required
                                    />

                                </div>


                                {/* Password */}

                                <div className="mb-3">

                                    <label className="form-label fw-semibold">
                                        Password
                                    </label>

                                    <div className="input-group">

                                        <input
                                            type={
                                                showPassword
                                                    ? "text"
                                                    : "password"
                                            }
                                            className="form-control form-control-lg"
                                            placeholder="Enter your password"
                                            value={password}
                                            onChange={(e) =>
                                                setPassword(e.target.value)
                                            }
                                            required
                                        />

                                        <button
                                            type="button"
                                            className="btn btn-outline-secondary"
                                            onClick={() =>
                                                setShowPassword(
                                                    !showPassword
                                                )
                                            }
                                        >
                                            {showPassword
                                                ? "🙈"
                                                : "👁️"}
                                        </button>

                                    </div>

                                </div>


                                {/* Forgot Password */}

                                <div className="text-end mb-4">

                                    <button
                                        type="button"
                                        className="btn btn-link text-decoration-none p-0"
                                        onClick={() =>
                                            setShowForgotPassword(
                                                true
                                            )
                                        }
                                    >
                                        Forgot Password?
                                    </button>

                                </div>


                                {/* Login Button */}

                                <button
                                    type="submit"
                                    className="btn btn-primary btn-lg w-100"
                                    disabled={loading}
                                >

                                    {loading ? (

                                        <>
                                            <span
                                                className="spinner-border spinner-border-sm me-2"
                                            ></span>

                                            Logging in...
                                        </>

                                    ) : (

                                        "Login"

                                    )}

                                </button>

                            </form>

                        </>

                    )}


                    {/* ================================================= */}
                    {/* FORGOT PASSWORD */}
                    {/* ================================================= */}

                    {showForgotPassword && (

                        <>

                            <h4 className="text-center mb-2">
                                🔐 Forgot Password?
                            </h4>

                            <p className="text-center text-muted mb-4">
                                Reset your MediPulse account password
                            </p>


                            {/* Email */}

                            <div className="mb-3">

                                <label className="form-label fw-semibold">
                                    Registered Email
                                </label>

                                <input
                                    type="email"
                                    className="form-control form-control-lg"
                                    placeholder="Enter your registered email"
                                    value={email}
                                    onChange={(e) =>
                                        setEmail(e.target.value)
                                    }
                                    required
                                    disabled={otpSent}
                                />

                            </div>


                            {/* SEND OTP */}

                            {!otpSent && (

                                <button
                                    type="button"
                                    className="btn btn-primary btn-lg w-100 mb-3"
                                    onClick={handleSendOtp}
                                    disabled={resetLoading}
                                >

                                    {resetLoading ? (

                                        <>
                                            <span
                                                className="spinner-border spinner-border-sm me-2"
                                            ></span>

                                            Sending OTP...
                                        </>

                                    ) : (

                                        "📧 Send OTP"

                                    )}

                                </button>

                            )}


                            {/* OTP + PASSWORD */}

                            {otpSent && (

                                <form
                                    onSubmit={
                                        handleResetPassword
                                    }
                                >

                                    {/* OTP */}

                                    <div className="mb-3">

                                        <label className="form-label fw-semibold">
                                            OTP
                                        </label>

                                        <input
                                            type="text"
                                            className="form-control form-control-lg text-center"
                                            placeholder="Enter 6-digit OTP"
                                            value={otp}
                                            onChange={(e) =>
                                                setOtp(
                                                    e.target.value
                                                )
                                            }
                                            maxLength="6"
                                            required
                                        />

                                        <small className="text-muted">
                                            OTP is valid for 10 minutes.
                                        </small>

                                    </div>


                                    {/* New Password */}

                                    <div className="mb-3">

                                        <label className="form-label fw-semibold">
                                            New Password
                                        </label>

                                        <div className="input-group">

                                            <input
                                                type={
                                                    showNewPassword
                                                        ? "text"
                                                        : "password"
                                                }
                                                className="form-control form-control-lg"
                                                placeholder="Enter new password"
                                                value={newPassword}
                                                onChange={(e) =>
                                                    setNewPassword(
                                                        e.target.value
                                                    )
                                                }
                                                required
                                            />

                                            <button
                                                type="button"
                                                className="btn btn-outline-secondary"
                                                onClick={() =>
                                                    setShowNewPassword(
                                                        !showNewPassword
                                                    )
                                                }
                                            >
                                                {showNewPassword
                                                    ? "🙈"
                                                    : "👁️"}
                                            </button>

                                        </div>

                                    </div>


                                    {/* Confirm Password */}

                                    <div className="mb-4">

                                        <label className="form-label fw-semibold">
                                            Confirm New Password
                                        </label>

                                        <input
                                            type="password"
                                            className="form-control form-control-lg"
                                            placeholder="Confirm new password"
                                            value={
                                                confirmPassword
                                            }
                                            onChange={(e) =>
                                                setConfirmPassword(
                                                    e.target.value
                                                )
                                            }
                                            required
                                        />

                                    </div>


                                    {/* Reset Button */}

                                    <button
                                        type="submit"
                                        className="btn btn-success btn-lg w-100 mb-3"
                                        disabled={resetLoading}
                                    >

                                        {resetLoading ? (

                                            <>
                                                <span
                                                    className="spinner-border spinner-border-sm me-2"
                                                ></span>

                                                Resetting Password...
                                            </>

                                        ) : (

                                            "🔑 Reset Password"

                                        )}

                                    </button>

                                </form>

                            )}


                            {/* Back */}

                            <div className="text-center mt-3">

                                <button
                                    type="button"
                                    className="btn btn-link text-decoration-none"
                                    onClick={
                                        handleBackToLogin
                                    }
                                >
                                    ← Back to Login
                                </button>

                            </div>

                        </>

                    )}


                    <hr className="mt-4" />

                    <p className="text-center text-muted mb-0">
                        © 2026 MediPulse Hospital
                    </p>

                </div>

            </div>

        </div>
    );
}

export default Login;
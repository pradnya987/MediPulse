import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function ForgotPassword() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);

  // ============================
  // SEND OTP
  // ============================

  const handleSendOtp = async (e) => {

    e.preventDefault();

    const enteredEmail = email.trim();

    if (!enteredEmail) {
      alert("Please enter your registered email address.");
      return;
    }

    try {

      setLoading(true);

      console.log("=================================");
      console.log("FORGOT PASSWORD");
      console.log("Email being sent:", enteredEmail);
      console.log("=================================");

      await axios.post(
        "http://localhost:8080/api/auth/forgot-password",
        {
          email: enteredEmail
        }
      );

      alert("OTP sent successfully to your email.");

      // Keep trimmed email for reset-password request
      setEmail(enteredEmail);

      setOtpSent(true);

    } catch (error) {

      console.error("Forgot Password Error:", error);

      console.log(
        "Backend Response:",
        error.response?.data
      );

      alert(
        error.response?.data?.message ||
        error.response?.data ||
        "Unable to send OTP."
      );

    } finally {

      setLoading(false);

    }
  };


  // ============================
  // RESET PASSWORD
  // ============================

  const handleResetPassword = async (e) => {

    e.preventDefault();

    const enteredEmail = email.trim();
    const enteredOtp = otp.trim();

    if (!enteredEmail) {
      alert("Email is required.");
      return;
    }

    if (!enteredOtp) {
      alert("Please enter the OTP.");
      return;
    }

    if (!newPassword) {
      alert("Please enter your new password.");
      return;
    }

    try {

      setLoading(true);

      console.log("=================================");
      console.log("RESET PASSWORD");
      console.log("Email:", enteredEmail);
      console.log("OTP:", enteredOtp);
      console.log("=================================");

      await axios.post(
        "http://localhost:8080/api/auth/reset-password",
        {
          email: enteredEmail,
          otp: enteredOtp,
          newPassword: newPassword
        }
      );

      alert(
        "Password reset successfully. Please login with your new password."
      );

      navigate("/login");

    } catch (error) {

      console.error("Reset Password Error:", error);

      console.log(
        "Backend Response:",
        error.response?.data
      );

      alert(
        error.response?.data?.message ||
        error.response?.data ||
        "Unable to reset password."
      );

    } finally {

      setLoading(false);

    }
  };


  return (

    <div
      className="min-vh-100 d-flex align-items-center"
      style={{
        background:
          "linear-gradient(135deg, #eaf4ff, #f8fbff)"
      }}
    >

      <div className="container">

        <div className="row justify-content-center">

          <div className="col-lg-5 col-md-7">

            <div
              className="card border-0 shadow-lg"
              style={{
                borderRadius: "20px"
              }}
            >

              <div className="card-body p-5">

                {/* HEADER */}

                <div className="text-center mb-4">

                  <div
                    style={{
                      fontSize: "55px"
                    }}
                  >
                    🔐
                  </div>

                  <h2
                    className="fw-bold"
                    style={{
                      color: "#0d3b66"
                    }}
                  >
                    Forgot Password?
                  </h2>

                  <p className="text-muted">
                    Reset your MediPulse account password
                  </p>

                </div>


                {/* ========================= */}
                {/* EMAIL FORM */}
                {/* ========================= */}

                {!otpSent ? (

                  <form onSubmit={handleSendOtp}>

                    <div className="mb-4">

                      <label className="form-label fw-semibold">
                        Email Address
                      </label>

                      <div className="input-group">

                        <span className="input-group-text">
                          ✉️
                        </span>

                        <input
                          type="email"
                          className="form-control"
                          placeholder="Enter your registered email"
                          value={email}
                          onChange={(e) =>
                            setEmail(e.target.value)
                          }
                          required
                        />

                      </div>

                      <small className="text-muted">
                        Enter the email registered with MediPulse HMS.
                      </small>

                    </div>


                    <button
                      type="submit"
                      className="btn btn-primary w-100 py-2 fw-semibold"
                      disabled={loading}
                    >

                      {loading
                        ? "Sending OTP..."
                        : "Send OTP"}

                    </button>

                  </form>

                ) : (


                  /* ========================= */
                  /* OTP + NEW PASSWORD FORM */
                  /* ========================= */

                  <form onSubmit={handleResetPassword}>

                    <div className="alert alert-success">

                      OTP has been sent to:

                      <br />

                      <strong>
                        {email}
                      </strong>

                    </div>


                    {/* OTP */}

                    <div className="mb-3">

                      <label className="form-label fw-semibold">
                        OTP
                      </label>

                      <input
                        type="text"
                        className="form-control"
                        placeholder="Enter 6 digit OTP"
                        value={otp}
                        onChange={(e) =>
                          setOtp(e.target.value)
                        }
                        maxLength={6}
                        required
                      />

                    </div>


                    {/* NEW PASSWORD */}

                    <div className="mb-4">

                      <label className="form-label fw-semibold">
                        New Password
                      </label>

                      <input
                        type="password"
                        className="form-control"
                        placeholder="Enter new password"
                        value={newPassword}
                        onChange={(e) =>
                          setNewPassword(e.target.value)
                        }
                        required
                      />

                    </div>


                    <button
                      type="submit"
                      className="btn btn-primary w-100 py-2 fw-semibold"
                      disabled={loading}
                    >

                      {loading
                        ? "Resetting Password..."
                        : "Reset Password"}

                    </button>


                    {/* TRY DIFFERENT EMAIL */}

                    <button
                      type="button"
                      className="btn btn-outline-secondary w-100 mt-2"
                      onClick={() => {
                        setOtpSent(false);
                        setOtp("");
                        setNewPassword("");
                      }}
                    >
                      Use Different Email
                    </button>

                  </form>

                )}


                {/* BACK TO LOGIN */}

                <div className="text-center mt-4">

                  <button
                    type="button"
                    className="btn btn-link text-decoration-none"
                    onClick={() => navigate("/login")}
                  >
                    ← Back to Login
                  </button>

                </div>


                {/* FOOTER */}

                <div className="text-center mt-2">

                  <hr />

                  <small className="text-muted">
                    🔐 Secure MediPulse HMS
                  </small>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default ForgotPassword;
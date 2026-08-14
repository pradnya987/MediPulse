import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

import ReceptionistLayout from "../../layouts/ReceptionistLayout";
import { createOpdBill } from "../../services/opdBillService";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

import Button from "react-bootstrap/Button";

function GenerateOpdBill() {

    const navigate = useNavigate();
    const location = useLocation();

    const { appointment } = location.state || {};

    const [bill, setBill] = useState(null);

    const [paymentMode, setPaymentMode] = useState("CASH");

    const [loading, setLoading] = useState(false);


    // =====================================================
    // LOAD RAZORPAY SCRIPT
    // =====================================================

    const loadRazorpayScript = () => {

        return new Promise((resolve) => {

            if (window.Razorpay) {
                resolve(true);
                return;
            }

            const script = document.createElement("script");

            script.src =
                "https://checkout.razorpay.com/v1/checkout.js";

            script.onload = () => {
                resolve(true);
            };

            script.onerror = () => {
                resolve(false);
            };

            document.body.appendChild(script);
        });
    };


    // =====================================================
    // CREATE CASH BILL
    // =====================================================

    const createCashBill = async () => {

        try {

            setLoading(true);

            const request = {

                appointmentId:
                    appointment.appointmentId,

                patientId:
                    appointment.patientId,

                paymentMode:
                    "CASH",

                paid:
                    true
            };


            const response =
                await createOpdBill(request);


            setBill(response);


        } catch (error) {

            console.error(
                "Cash bill error:",
                error
            );

            alert(
                error.response?.data?.message ||
                "Unable to generate OPD Bill."
            );


        } finally {

            setLoading(false);
        }
    };


    // =====================================================
    // RAZORPAY PAYMENT
    // =====================================================

    const startRazorpayPayment = async () => {

        try {

            setLoading(true);


            // -------------------------------------------------
            // STEP 1: LOAD RAZORPAY CHECKOUT
            // -------------------------------------------------

            const loaded =
                await loadRazorpayScript();


            if (!loaded) {

                alert(
                    "Razorpay failed to load. Please check your internet connection."
                );

                setLoading(false);

                return;
            }


            // -------------------------------------------------
            // STEP 2: GET JWT TOKEN
            // -------------------------------------------------

            const token =
                localStorage.getItem("token");


            if (!token) {

                alert(
                    "Your session has expired. Please login again."
                );

                setLoading(false);

                return;
            }


            // -------------------------------------------------
            // STEP 3: CREATE RAZORPAY ORDER
            // -------------------------------------------------

            const orderResponse =
                await fetch(
                    "http://localhost:8082/api/bills/razorpay/create-order",
                    {

                        method: "POST",

                        headers: {

                            "Content-Type":
                                "application/json",

                            Authorization:
                                `Bearer ${token}`
                        },

                        body: JSON.stringify({

                            amount:
                                appointment.consultationFee,

                            receipt:
                                `OPD-${appointment.appointmentId}-${Date.now()}`
                        })
                    }
                );


            if (!orderResponse.ok) {

                const errorText =
                    await orderResponse.text();

                console.error(
                    "Create order error:",
                    errorText
                );

                throw new Error(
                    "Unable to create Razorpay order."
                );
            }


            const order =
                await orderResponse.json();


            console.log(
                "Razorpay order created:",
                order
            );


            // -------------------------------------------------
            // CHECK RAZORPAY KEY
            // -------------------------------------------------

            const razorpayKey =
                import.meta.env.VITE_RAZORPAY_KEY_ID;


            if (!razorpayKey) {

                alert(
                    "Razorpay Key ID is missing. Check your React .env file."
                );

                setLoading(false);

                return;
            }


            // -------------------------------------------------
            // STEP 4: RAZORPAY CHECKOUT OPTIONS
            // -------------------------------------------------

            const options = {

                key:
                    razorpayKey,

                amount:
                    order.amount,

                currency:
                    order.currency || "INR",

                name:
                    "MediPulse Hospital",

                description:
                    "OPD Consultation Fee",

                order_id:
                    order.orderId,


                // -------------------------------------------------
                // PATIENT INFORMATION
                // -------------------------------------------------

                prefill: {

                    name:
                        appointment.patientName || "",

                    email:
                        appointment.patientEmail || "",

                    contact:
                        appointment.patientMobile || ""
                },


                // -------------------------------------------------
                // THEME
                // -------------------------------------------------

                theme: {

                    color:
                        "#198754"
                },


                // -------------------------------------------------
                // PAYMENT SUCCESS
                // -------------------------------------------------

                handler:
                    async function (paymentResponse) {

                        console.log(
                            "Razorpay payment successful:",
                            paymentResponse
                        );


                        try {

                            // =========================================
                            // STEP 5: VERIFY PAYMENT
                            // =========================================

                            const verifyResponse =
                                await fetch(
                                    "http://localhost:8082/api/bills/razorpay/verify-payment",
                                    {

                                        method: "POST",

                                        headers: {

                                            "Content-Type":
                                                "application/json",

                                            Authorization:
                                                `Bearer ${token}`
                                        },

                                        body: JSON.stringify({

                                            razorpayOrderId:
                                                paymentResponse.razorpay_order_id,

                                            razorpayPaymentId:
                                                paymentResponse.razorpay_payment_id,

                                            razorpaySignature:
                                                paymentResponse.razorpay_signature
                                        })
                                    }
                                );


                            const verification =
                                await verifyResponse.json();


                            console.log(
                                "Payment verification:",
                                verification
                            );


                            // =========================================
                            // PAYMENT NOT VERIFIED
                            // =========================================

                            if (
                                !verifyResponse.ok ||
                                verification.verified !== true
                            ) {

                                alert(
                                    verification.message ||
                                    "Payment verification failed."
                                );

                                setLoading(false);

                                return;
                            }


                            // =========================================
                            // PAYMENT VERIFIED
                            // NOW CREATE OPD BILL
                            // =========================================

                            const billRequest = {

                                appointmentId:
                                    appointment.appointmentId,

                                patientId:
                                    appointment.patientId,

                                paymentMode:
                                    "RAZORPAY",

                                paid:
                                    true
                            };


                            const billResponse =
                                await createOpdBill(
                                    billRequest
                                );


                            console.log(
                                "OPD Bill created:",
                                billResponse
                            );


                            setBill(
                                billResponse
                            );


                        } catch (error) {

                            console.error(
                                "Payment verification/bill creation error:",
                                error
                            );

                            alert(
                                "Payment was successful, but bill creation failed. Please contact administrator."
                            );


                        } finally {

                            setLoading(false);
                        }
                    },


                // -------------------------------------------------
                // CHECKOUT CLOSED
                // -------------------------------------------------

                modal: {

                    ondismiss:
                        function () {

                            console.log(
                                "Razorpay checkout closed."
                            );

                            setLoading(false);
                        }
                }
            };


            // -------------------------------------------------
            // STEP 6: CREATE RAZORPAY INSTANCE
            // -------------------------------------------------

            const razorpay =
                new window.Razorpay(options);


            // -------------------------------------------------
            // PAYMENT FAILED
            // -------------------------------------------------

            razorpay.on(
                "payment.failed",
                function (response) {

                    console.error(
                        "Payment failed:",
                        response.error
                    );


                    alert(
                        response.error?.description ||
                        "Payment failed."
                    );


                    setLoading(false);
                }
            );


            // -------------------------------------------------
            // STEP 7: OPEN RAZORPAY
            // -------------------------------------------------

            razorpay.open();


        } catch (error) {

            console.error(
                "Razorpay error:",
                error
            );


            alert(
                error.message ||
                "Unable to start Razorpay payment."
            );


            setLoading(false);
        }
    };


    // =====================================================
    // HANDLE GENERATE BILL
    // =====================================================

    const handleGenerateBill = () => {

        if (!appointment) {

            alert(
                "No appointment selected."
            );

            return;
        }


        if (paymentMode === "CASH") {

            createCashBill();

        } else {

            startRazorpayPayment();
        }
    };


    // =====================================================
    // DOWNLOAD PDF
    // =====================================================

    const downloadPDF = () => {

        if (!bill) return;


        const doc =
            new jsPDF();


        // -------------------------------------------------
        // HEADER
        // -------------------------------------------------

        doc.setFontSize(20);

        doc.text(
            "MediPulse Hospital",
            70,
            20
        );


        doc.setFontSize(15);

        doc.text(
            "OPD BILL",
            90,
            30
        );


        doc.setFontSize(12);


        doc.text(
            `Bill Number : ${bill.billNumber}`,
            15,
            45
        );


        doc.text(
            `Patient : ${bill.patientName}`,
            15,
            55
        );


        doc.text(
            `Date : ${bill.billDate}`,
            15,
            65
        );


        // -------------------------------------------------
        // TABLE
        // -------------------------------------------------

        autoTable(
            doc,
            {

                startY: 80,

                head: [
                    [
                        "Description",
                        "Value"
                    ]
                ],

                body: [

                    [
                        "Consultation Fee",
                        `₹ ${bill.consultationFee}`
                    ],

                    [
                        "Payment Mode",
                        bill.paymentMode
                    ],

                    [
                        "Status",
                        bill.paid
                            ? "Paid"
                            : "Pending"
                    ]

                ]
            }
        );


        // -------------------------------------------------
        // TOTAL
        // -------------------------------------------------

        doc.setFontSize(18);

        doc.text(

            `Total : ₹ ${bill.consultationFee}`,

            140,

            doc.lastAutoTable.finalY + 20
        );


        // -------------------------------------------------
        // SAVE PDF
        // -------------------------------------------------

        doc.save(
            `${bill.billNumber}.pdf`
        );
    };


    // =====================================================
    // NO APPOINTMENT
    // =====================================================

    if (!appointment) {

        return (

            <ReceptionistLayout>

                <div className="container mt-5">

                    <div className="alert alert-danger">

                        No Appointment Selected.

                    </div>

                </div>

            </ReceptionistLayout>
        );
    }


    // =====================================================
    // BILL CREATED
    // =====================================================

    if (bill) {

        return (

            <ReceptionistLayout>

                <div className="container mt-4">

                    <div className="card shadow">

                        <div className="card-header bg-success text-white">

                            <h3>
                                OPD Bill
                            </h3>

                        </div>


                        <div className="card-body">


                            <div className="alert alert-success">

                                <h5>
                                    ✓ Bill Saved Successfully
                                </h5>

                            </div>


                            <h5>
                                Bill Number :
                                {" "}
                                {bill.billNumber}
                            </h5>


                            <h5>
                                Patient :
                                {" "}
                                {bill.patientName}
                            </h5>


                            <h5>
                                Date :
                                {" "}
                                {bill.billDate}
                            </h5>


                            <hr />


                            <table className="table table-bordered">

                                <tbody>

                                    <tr>

                                        <th>
                                            Consultation Fee
                                        </th>

                                        <td>
                                            ₹ {bill.consultationFee}
                                        </td>

                                    </tr>


                                    <tr>

                                        <th>
                                            Payment Mode
                                        </th>

                                        <td>
                                            {bill.paymentMode}
                                        </td>

                                    </tr>


                                    <tr>

                                        <th>
                                            Status
                                        </th>

                                        <td>

                                            {bill.paid
                                                ? "Paid"
                                                : "Pending"}

                                        </td>

                                    </tr>

                                </tbody>

                            </table>


                            <h3 className="text-end">

                                Total :
                                {" "}
                                ₹ {bill.consultationFee}

                            </h3>


                            <div className="mt-4">


                                <Button
                                    variant="primary"
                                    onClick={() =>
                                        navigate(
                                            "/opd-bills"
                                        )
                                    }
                                >

                                    View All Bills

                                </Button>


                                <Button
                                    variant="success"
                                    className="ms-2"
                                    onClick={downloadPDF}
                                >

                                    Download PDF

                                </Button>


                                <Button
                                    variant="secondary"
                                    className="ms-2"
                                    onClick={() =>
                                        navigate(
                                            "/receptionist"
                                        )
                                    }
                                >

                                    Back to Dashboard

                                </Button>


                            </div>


                        </div>

                    </div>

                </div>

            </ReceptionistLayout>
        );
    }


    // =====================================================
    // PAYMENT SELECTION PAGE
    // =====================================================

    return (

        <ReceptionistLayout>

            <div className="container mt-4">

                <div className="card shadow">

                    <div className="card-header bg-primary text-white">

                        <h3>
                            Generate OPD Bill
                        </h3>

                    </div>


                    <div className="card-body">


                        <h5>
                            Patient :
                            {" "}
                            {appointment.patientName}
                        </h5>


                        <h5>
                            Appointment ID :
                            {" "}
                            {appointment.appointmentId}
                        </h5>


                        <h5>
                            Consultation Fee :
                            {" "}
                            ₹ {appointment.consultationFee}
                        </h5>


                        <hr />


                        <h5>
                            Select Payment Method
                        </h5>


                        <div className="mt-3">


                            {/* CASH */}

                            <div className="form-check mb-3">

                                <input
                                    className="form-check-input"
                                    type="radio"
                                    name="paymentMode"
                                    id="cash"
                                    value="CASH"
                                    checked={
                                        paymentMode === "CASH"
                                    }
                                    onChange={(e) =>
                                        setPaymentMode(
                                            e.target.value
                                        )
                                    }
                                    disabled={loading}
                                />


                                <label
                                    className="form-check-label"
                                    htmlFor="cash"
                                >

                                    <strong>
                                        Cash
                                    </strong>

                                    <br />

                                    <small>
                                        Pay at reception counter
                                    </small>

                                </label>

                            </div>


                            {/* RAZORPAY */}

                            <div className="form-check mb-3">

                                <input
                                    className="form-check-input"
                                    type="radio"
                                    name="paymentMode"
                                    id="razorpay"
                                    value="RAZORPAY"
                                    checked={
                                        paymentMode === "RAZORPAY"
                                    }
                                    onChange={(e) =>
                                        setPaymentMode(
                                            e.target.value
                                        )
                                    }
                                    disabled={loading}
                                />


                                <label
                                    className="form-check-label"
                                    htmlFor="razorpay"
                                >

                                    <strong>
                                        Online Payment
                                    </strong>

                                    <br />

                                    <small>
                                        Pay securely using Razorpay
                                    </small>

                                </label>

                            </div>

                        </div>


                        <hr />


                        <div className="d-flex gap-2">


                            <Button
                                variant="primary"
                                onClick={
                                    handleGenerateBill
                                }
                                disabled={loading}
                            >

                                {loading
                                    ? "Processing..."
                                    : paymentMode === "CASH"
                                        ? "Save Cash Bill"
                                        : "Pay with Razorpay"
                                }

                            </Button>


                            <Button
                                variant="secondary"
                                onClick={() =>
                                    navigate(
                                        "/appointments"
                                    )
                                }
                                disabled={loading}
                            >

                                Cancel

                            </Button>


                        </div>


                    </div>

                </div>

            </div>

        </ReceptionistLayout>
    );
}

export default GenerateOpdBill;
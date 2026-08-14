import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import AdminLayout from "../../layouts/AdminLayout";
import ReceptionistLayout from "../../layouts/ReceptionistLayout";

import { getAllAppointments } from "../../services/appointmentService";
import { getAllMedicines } from "../../services/medicineService";
import {
    createBill,
    verifyRazorpayPayment
} from "../../services/billService";

function AddBill() {

    const navigate = useNavigate();

    const role = localStorage.getItem("role");

    const Layout =
        role === "RECEPTIONIST"
            ? ReceptionistLayout
            : AdminLayout;

    const [appointments, setAppointments] = useState([]);

    const [medicines, setMedicines] = useState([]);

    const [selectedAppointment, setSelectedAppointment] = useState(null);

    const [bill, setBill] = useState({

        appointmentId: "",

        patientId: "",

        paymentMode: "CASH",

        paid: true,

        billItems: []

    });

    useEffect(() => {

        loadData();

    }, []);

    const loadData = async () => {

        try {

            const appointmentData =
                await getAllAppointments();

            const medicineData =
                await getAllMedicines();

            setAppointments(appointmentData);

            setMedicines(medicineData);

        }
        catch (error) {

            console.error(error);

            Swal.fire(
                "Error",
                "Unable to load data.",
                "error"
            );

        }

    };

    const handleAppointmentChange = (id) => {

        const appointment = appointments.find(

            a => a.appointmentId === Number(id)

        );

        setSelectedAppointment(appointment);

        setBill(prev => ({

            ...prev,

            appointmentId: appointment.appointmentId,

            patientId: appointment.patientId

        }));

    };

    const addMedicine = () => {

        setBill(prev => ({

            ...prev,

            billItems: [

                ...prev.billItems,

                {

                    medicineId: "",

                    quantity: 1

                }

            ]

        }));

    };

    const removeMedicine = (index) => {

        const items = [...bill.billItems];

        items.splice(index, 1);

        setBill({

            ...bill,

            billItems: items

        });

    };

    const handleMedicineChange = (index, field, value) => {

        const items = [...bill.billItems];

        items[index][field] = value;

        setBill({

            ...bill,

            billItems: items

        });

    };

    const medicineTotal = useMemo(() => {

        let total = 0;

        bill.billItems.forEach(item => {

            const medicine = medicines.find(

                m => m.medicineId === Number(item.medicineId)

            );

            if (medicine) {

                total +=
                    medicine.sellingPrice *
                    Number(item.quantity);

            }

        });

        return total;

    }, [bill.billItems, medicines]);

    const consultationFee =
        selectedAppointment
            ? selectedAppointment.consultationFee
            : 0;

    const grandTotal =
        consultationFee +
        medicineTotal;

    return (

        <Layout>

            <div className="container">

                <div className="card shadow">

                    <div className="card-header bg-primary text-white">

                        <h3>Create Bill</h3>

                    </div>

                    <div className="card-body">

                        <div className="mb-3">

                            <label className="form-label">

                                Appointment

                            </label>

                            <select

                                className="form-select"

                                onChange={(e) =>
                                    handleAppointmentChange(e.target.value)
                                }

                            >

                                <option value="">

                                    Select Appointment

                                </option>

                                {

                                    appointments.map(a => (

                                        <option

                                            key={a.appointmentId}

                                            value={a.appointmentId}

                                        >

                                            {a.appointmentNumber}
                                            {" - "}
                                            {a.patientName}

                                        </option>

                                    ))

                                }

                            </select>

                        </div>

                        {

                            selectedAppointment && (

                                <div className="alert alert-info">

                                    <div>

                                        <strong>Patient :</strong>

                                        {" "}

                                        {selectedAppointment.patientName}

                                    </div>

                                    <div>

                                        <strong>Doctor :</strong>

                                        {" "}

                                        {selectedAppointment.doctorName}

                                    </div>

                                    <div>

                                        <strong>Consultation :</strong>

                                        ₹ {selectedAppointment.consultationFee}

                                    </div>

                                </div>

                            )

                        }

                        <hr />

                        <div className="d-flex justify-content-between mb-3">

                            <h5>Medicines</h5>

                            <button

                                className="btn btn-success"

                                onClick={addMedicine}

                                type="button"

                            >

                                + Add Medicine

                            </button>

                        </div>

                        <table className="table table-bordered">

                            <thead>

                                <tr>

                                    <th>Medicine</th>

                                    <th width="120">

                                        Quantity

                                    </th>

                                    <th width="120">

                                        Price

                                    </th>

                                    <th width="120">

                                        Total

                                    </th>

                                    <th width="100">

                                        Action

                                    </th>

                                </tr>

                            </thead>

                            <tbody>

                                {
                                    bill.billItems.map((item, index) => {

                                        const medicine =
                                            medicines.find(

                                                m =>
                                                    m.medicineId ===
                                                    Number(item.medicineId)

                                            );

                                        return (

                                            <tr key={index}>

                                                <td>

                                                    <select

                                                        className="form-select"

                                                        value={item.medicineId}

                                                        onChange={(e) =>
                                                            handleMedicineChange(
                                                                index,
                                                                "medicineId",
                                                                e.target.value
                                                            )
                                                        }

                                                    >

                                                        <option value="">

                                                            Select

                                                        </option>

                                                        {

                                                            medicines.map(m => (

                                                                <option

                                                                    key={m.medicineId}

                                                                    value={m.medicineId}

                                                                >

                                                                    {m.medicineName}

                                                                </option>

                                                            ))

                                                        }

                                                    </select>

                                                </td>

                                                                                                <td>

                                                    <input
                                                        type="number"
                                                        min="1"
                                                        className="form-control"
                                                        value={item.quantity}
                                                        onChange={(e) =>
                                                            handleMedicineChange(
                                                                index,
                                                                "quantity",
                                                                e.target.value
                                                            )
                                                        }
                                                    />

                                                </td>

                                                <td>

                                                    ₹{" "}

                                                    {medicine
                                                        ? medicine.sellingPrice
                                                        : 0}

                                                </td>

                                                <td>

                                                    ₹{" "}

                                                    {medicine
                                                        ? (
                                                            medicine.sellingPrice *
                                                            Number(item.quantity)
                                                        ).toFixed(2)
                                                        : "0.00"}

                                                </td>

                                                <td>

                                                    <button
                                                        type="button"
                                                        className="btn btn-danger btn-sm"
                                                        onClick={() =>
                                                            removeMedicine(index)
                                                        }
                                                    >
                                                        Remove
                                                    </button>

                                                </td>

                                            </tr>

                                        );

                                    })

                                }

                            </tbody>

                        </table>

                        <div className="row mt-4">

                            <div className="col-md-6">

                                <label className="form-label">

                                    Payment Mode

                                </label>

                                <select
                                    className="form-select"
                                    value={bill.paymentMode}
                                    onChange={(e) =>
                                        setBill({
                                            ...bill,
                                            paymentMode: e.target.value
                                        })
                                    }
                                >

                                    <option value="CASH">Cash</option>

                                    <option value="CARD">Card</option>

                                    <option value="UPI">UPI</option>

                                    <option value="NET_BANKING">
                                        Net Banking
                                    </option>

                                </select>

                            </div>

                            <div className="col-md-6 d-flex align-items-center">

                                <div className="form-check mt-4">

                                    <input
                                        type="checkbox"
                                        className="form-check-input"
                                        checked={bill.paid}
                                        onChange={(e) =>
                                            setBill({
                                                ...bill,
                                                paid: e.target.checked
                                            })
                                        }
                                    />

                                    <label className="form-check-label">

                                        Paid

                                    </label>

                                </div>

                            </div>

                        </div>

                        <hr />

                        <div className="card bg-light">

                            <div className="card-body">

                                <h5>Bill Summary</h5>

                                <p>

                                    Consultation Fee :

                                    <strong className="float-end">

                                        ₹ {consultationFee.toFixed(2)}

                                    </strong>

                                </p>

                                <p>

                                    Medicine Amount :

                                    <strong className="float-end">

                                        ₹ {medicineTotal.toFixed(2)}

                                    </strong>

                                </p>

                                <hr />

                                <h4>

                                    Grand Total

                                    <span className="float-end text-success">

                                        ₹ {grandTotal.toFixed(2)}

                                    </span>

                                </h4>

                            </div>

                        </div>

                        <div className="mt-4 d-flex justify-content-end">

                            <button
                                className="btn btn-secondary me-2"
                                onClick={() => navigate("/bills")}
                            >
                                Cancel
                            </button>

                            <button
                                className="btn btn-primary"
                                onClick={handleSubmit}
                            >
                                Save Bill
                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </Layout>

    );

   async function handleSubmit() {

    if (!bill.appointmentId) {

        Swal.fire(
            "Validation",
            "Please select an appointment.",
            "warning"
        );

        return;
    }

    if (bill.billItems.length === 0) {

        Swal.fire(
            "Validation",
            "Please add at least one medicine.",
            "warning"
        );

        return;
    }

    try {

        // ==========================================
        // 1. CREATE BILL
        // ==========================================

        const createdBill = await createBill(bill);

        console.log("Created Bill:", createdBill);


        // ==========================================
        // 2. CHECK RAZORPAY
        // ==========================================

        if (!window.Razorpay) {

            Swal.fire(
                "Error",
                "Razorpay Checkout is not loaded. Please refresh the page.",
                "error"
            );

            return;
        }


        // ==========================================
        // 3. RAZORPAY CHECKOUT OPTIONS
        // ==========================================

        const options = {

            key: import.meta.env.VITE_RAZORPAY_KEY_ID,

            amount: Math.round(createdBill.amount * 100),

            currency: "INR",

            name: "MediPulse Hospital",

            description:
                `Payment for ${createdBill.billNumber}`,

            order_id:
                createdBill.razorpayOrderId,


            // ======================================
            // PAYMENT SUCCESS
            // ======================================

            handler: async function (response) {

                console.log(
                    "Razorpay Response:",
                    response
                );

                try {

                    const paymentData = {

                        razorpayOrderId:
                            response.razorpay_order_id,

                        razorpayPaymentId:
                            response.razorpay_payment_id,

                        razorpaySignature:
                            response.razorpay_signature

                    };


                    // ==================================
                    // 4. VERIFY PAYMENT
                    // ==================================

                    const verifiedBill =
                        await verifyRazorpayPayment(
                            createdBill.billId,
                            paymentData
                        );


                    console.log(
                        "Verified Bill:",
                        verifiedBill
                    );


                    Swal.fire(
                        "Payment Successful!",
                        "Payment verified successfully.",
                        "success"
                    );


                    navigate(
                        `/bills/${verifiedBill.billId}`
                    );

                }
                catch (error) {

                    console.error(
                        "Payment verification failed:",
                        error
                    );

                    Swal.fire(
                        "Verification Failed",
                        "Payment could not be verified.",
                        "error"
                    );

                }

            },


            // ======================================
            // PATIENT DETAILS
            // ======================================

            prefill: {

                name:
                    selectedAppointment?.patientName || "",

                email: "",

                contact: ""

            },


            // ======================================
            // EXTRA INFORMATION
            // ======================================

            notes: {

                billId:
                    String(createdBill.billId),

                billNumber:
                    createdBill.billNumber

            },


            theme: {

                color: "#0d6efd"

            }

        };


        // ==========================================
        // 5. OPEN RAZORPAY
        // ==========================================

        const razorpay =
            new window.Razorpay(options);


        // ==========================================
        // PAYMENT FAILED
        // ==========================================

        razorpay.on(
            "payment.failed",
            function (response) {

                console.error(
                    "Payment failed:",
                    response
                );

                Swal.fire(
                    "Payment Failed",
                    response.error?.description ||
                    "Payment could not be completed.",
                    "error"
                );

            }
        );


        razorpay.open();

    }
    catch (error) {

        console.error(
            "Create bill / Razorpay error:",
            error
        );

        Swal.fire(
            "Error",
            "Unable to create Razorpay payment.",
            "error"
        );

    }

}

}

export default AddBill;
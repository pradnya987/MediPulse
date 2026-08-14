import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

import AdminLayout from "../../layouts/AdminLayout";
import ReceptionistLayout from "../../layouts/ReceptionistLayout";
import PharmacistLayout from "../../layouts/PharmacistLayout";

import { getBillById } from "../../services/billService";

function BillDetails() {

    const { id } = useParams();
    const navigate = useNavigate();

    const role = localStorage.getItem("role");

    let Layout;

    if (role === "RECEPTIONIST") {
        Layout = ReceptionistLayout;
    }
    else if (role === "PHARMACIST") {
        Layout = PharmacistLayout;
    }
    else {
        Layout = AdminLayout;
    }

    const [bill, setBill] = useState(null);

    useEffect(() => {
        loadBill();
    }, []);

    const loadBill = async () => {

        try {

            const data = await getBillById(id);

            setBill(data);

        } catch (error) {

            console.error(error);

            Swal.fire(
                "Error",
                "Unable to load bill.",
                "error"
            );

        }

    };

    const downloadPDF = () => {

        const doc = new jsPDF();

        doc.setFontSize(20);
        doc.text("MediPulse Hospital", 14, 18);

        doc.setFontSize(11);
        doc.text("Pune, Maharashtra", 14, 28);
        doc.text("Phone : +91 9876543210", 14, 35);

        doc.line(14, 40, 195, 40);

        doc.text(`Bill No : ${bill.billNumber}`, 14, 50);
        doc.text(`Bill Date : ${bill.billDate}`, 14, 58);

        doc.text(`Patient : ${bill.patientName}`, 14, 66);

        doc.text(
            `Payment Mode : ${bill.paymentMode}`,
            14,
            74
        );

        autoTable(doc, {

            startY: 84,

            head: [[
                "Medicine",
                "Qty",
                "Unit Price",
                "Total"
            ]],

            body: bill.billItems.map(item => [

                item.medicineName,
                item.quantity,
                `₹ ${item.unitPrice}`,
                `₹ ${item.totalPrice}`

            ])

        });

        let y = doc.lastAutoTable.finalY + 12;

        doc.text(
            `Consultation Fee : ₹ ${bill.opdAmount}`,
            14,
            y
        );

        y += 8;

        doc.text(
            `Medicine Amount : ₹ ${bill.medicineAmount}`,
            14,
            y
        );

        y += 8;

        doc.setFontSize(14);

        doc.text(
            `Grand Total : ₹ ${bill.totalAmount}`,
            14,
            y
        );

        y += 20;

        doc.text(
            "Authorized Signature",
            140,
            y
        );

        doc.save(`${bill.billNumber}.pdf`);

    };

    if (!bill) {

        return (

            <Layout>

                <div className="container mt-5 text-center">

                    <div className="spinner-border text-primary"></div>

                </div>

            </Layout>

        );

    }

    return (

        <Layout>

            <div className="container">

                <div className="d-flex justify-content-between mb-4">

                    <h2>Invoice</h2>

                    <div>

                        <button
                            className="btn btn-secondary me-2"
                            onClick={() => window.print()}
                        >
                            🖨 Print
                        </button>

                        <button
                            className="btn btn-danger me-2"
                            onClick={downloadPDF}
                        >
                            📄 PDF
                        </button>

                        <button
                            className="btn btn-primary"
                            onClick={() => {

                                if (role === "PHARMACIST") {

                                    navigate("/pharmacist/bills");

                                } else {

                                    navigate("/bills");

                                }

                            }}
                        >
                            ← Back
                        </button>

                    </div>

                </div>

                <div className="card shadow">

                    <div className="card-body">

                        <div className="text-center mb-4">

                            <h2>
                                🏥 MediPulse Hospital
                            </h2>

                            <p className="mb-1">
                                Pune, Maharashtra
                            </p>

                            <p>
                                📞 +91 9876543210 |
                                ✉ medipulse@gmail.com
                            </p>

                            <hr />

                        </div>

                        <div className="row">

                            <div className="col-md-6">

                                <h5>
                                    Bill Information
                                </h5>

                                <p>
                                    <strong>Bill No :</strong> {bill.billNumber}
                                </p>

                                <p>
                                    <strong>Date :</strong> {bill.billDate}
                                </p>

                            </div>

                            <div className="col-md-6">

                                <h5>
                                    Patient Details
                                </h5>

                                <p>
                                    <strong>Name :</strong> {bill.patientName}
                                </p>

                                <p>
                                    <strong>Payment :</strong> {bill.paymentMode}
                                </p>

                                <p>

                                    <strong>Status :</strong>

                                    {

                                        bill.paid ?

                                            <span className="badge bg-success ms-2">
                                                PAID
                                            </span>

                                            :

                                            <span className="badge bg-danger ms-2">
                                                PENDING
                                            </span>

                                    }

                                </p>

                            </div>

                        </div>

                        <hr />

                        <table className="table table-bordered">

                            <thead className="table-dark">

                                <tr>

                                    <th>Medicine</th>
                                    <th>Quantity</th>
                                    <th>Unit Price</th>
                                    <th>Total</th>

                                </tr>

                            </thead>

                            <tbody>

                                {

                                    bill.billItems.map(item => (

                                        <tr key={item.billItemId}>

                                            <td>{item.medicineName}</td>

                                            <td>{item.quantity}</td>

                                            <td>₹ {item.unitPrice}</td>

                                            <td>₹ {item.totalPrice}</td>

                                        </tr>

                                    ))

                                }

                            </tbody>

                        </table>

                        <div className="row justify-content-end">

                            <div className="col-md-5">

                                <table className="table">

                                    <tbody>

                                        <tr>

                                            <th>Consultation Fee</th>

                                            <td className="text-end">
                                                ₹ {bill.opdAmount}
                                            </td>

                                        </tr>

                                        <tr>

                                            <th>Medicine Amount</th>

                                            <td className="text-end">
                                                ₹ {bill.medicineAmount}
                                            </td>

                                        </tr>

                                        <tr className="table-success">

                                            <th>Grand Total</th>

                                            <td className="text-end">

                                                <h4 className="text-success mb-0">
                                                    ₹ {bill.totalAmount}
                                                </h4>

                                            </td>

                                        </tr>

                                    </tbody>

                                </table>

                            </div>

                        </div>

                        <hr />

                        <div className="row mt-5">

                            <div className="col-6">

                                <p>
                                    Customer Signature
                                </p>

                                <br />

                                _______________________

                            </div>

                            <div className="col-6 text-end">

                                <p>
                                    Authorized Signature
                                </p>

                                <br />

                                _______________________

                            </div>

                        </div>

                        <hr />

                        <div className="text-center mt-4">

                            <h5>
                                Thank You!
                            </h5>

                            <p>

                                Thank you for choosing
                                <strong> MediPulse Hospital</strong>

                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </Layout>

    );

}

export default BillDetails;
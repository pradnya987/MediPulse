import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import PharmacistLayout from "../../layouts/PharmacistLayout";
import { createBill } from "../../services/billService";

function GenerateBill() {

    const navigate = useNavigate();

    const location = useLocation();

    const prescription = location.state?.prescription;

    const [bill, setBill] = useState(null);

    useEffect(() => {

        if (!prescription) {

            alert("Prescription data not found.");

            navigate("/pharmacist/prescriptions");

            return;
        }

        loadBill();

    }, []);

    const loadBill = async () => {

        try {

            const billRequest = {

                appointmentId: prescription.appointmentId,

                patientId: prescription.patientId,

                paymentMode: "CASH",

                paid: true,

                billItems: prescription.prescriptionItems.map(item => ({

                    medicineId: item.medicineId,

                    quantity: item.quantity

                }))

            };

            const response = await createBill(billRequest);

            setBill(response);

        }

        catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                "Unable to generate bill."
            );

        }

    };

    if (!bill) {

        return (

            <PharmacistLayout>

                <div className="container mt-5">

                    <h4>Generating Bill...</h4>

                </div>

            </PharmacistLayout>

        );

    }



const downloadPDF = () => {

    if (!bill) return;

    const doc = new jsPDF();

    doc.setFontSize(20);
    doc.text("MediPulse Hospital", 65, 20);

    doc.setFontSize(15);
    doc.text("PHARMACY BILL", 78, 30);

    doc.setFontSize(12);

    doc.text(`Bill Date : ${bill.billDate}`, 15, 45);
    doc.text(`Patient : ${bill.patientName}`, 15, 55);

    autoTable(doc, {
        startY: 70,
        head: [["Medicine", "Qty", "Price", "Total"]],
        body: bill.billItems.map(item => [
            item.medicineName,
            item.quantity,
            `₹ ${item.unitPrice}`,
            `₹ ${item.totalPrice}`
        ])
    });

    const y = doc.lastAutoTable.finalY + 15;

    doc.text(`OPD Amount : ₹ ${bill.opdAmount}`, 15, y);
    doc.text(`Medicine Amount : ₹ ${bill.medicineAmount}`, 15, y + 10);

    doc.setFontSize(15);

    doc.text(
        `Grand Total : ₹ ${bill.totalAmount}`,
        15,
        y + 25
    );

    doc.save(`Medicine-Bill-${bill.billDate}.pdf`);
};






    return (

        <PharmacistLayout>

            <div className="container mt-4">

                <div className="card shadow">

                    <div className="text-center mb-4">

                        <h2 className="fw-bold text-success">
                                MediPulse Hospital
                        </h2>

                            <h5>Pharmacy Bill</h5>

                        <hr />

                        </div>

                    <div className="card-body">

                        <div className="row mb-3">

                            <div className="col-md-6">

                                <h5>Patient</h5>

                                <p>{bill.patientName}</p>

                            </div>

                            <div className="col-md-6">

                                <h5>Bill Date</h5>

                                <p>{bill.billDate}</p>

                            </div>

                        </div>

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

                                {bill.billItems.map(item => (

                                    <tr key={item.billItemId}>

                                        <td>{item.medicineName}</td>

                                        <td>{item.quantity}</td>

                                        <td>₹ {item.unitPrice}</td>

                                        <td>₹ {item.totalPrice}</td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                        <div className="text-end">

                            

                            <h4>

                                Medicine Amount : ₹ {bill.medicineAmount}

                            </h4>

                           <h3 className="text-success">
                             Medicine Total : ₹ {bill.medicineAmount}
                           </h3>

                        </div>

                        <div className="mt-4">

                           <button
                             className="btn btn-success me-2"
                             onClick={downloadPDF}
                            >
                                 Download PDF
                            </button>

                            <button
                                 className="btn btn-primary me-2"
                                onClick={() => window.print()}
                            >
                                 Print Bill
                            </button>

                            <button
                                className="btn btn-secondary"
                                onClick={() =>
                                navigate("/pharmacist/prescriptions")
                            }
                            >
                                 Back
                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </PharmacistLayout>

    );

}

export default GenerateBill;
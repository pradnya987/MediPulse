import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";

import AdminLayout from "../../layouts/AdminLayout";
import { getOpdBillById } from "../../services/opdBillService";

function OpdBillDetails() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [bill, setBill] = useState(null);

    useEffect(() => {

        loadBill();

    }, []);

    const loadBill = async () => {

        try {

            const data = await getOpdBillById(id);

            setBill(data);

        }

        catch (error) {

            console.error(error);

            Swal.fire(
                "Error",
                "Unable to load OPD Bill.",
                "error"
            );

        }

    };

    if (!bill) {

        return (

            <AdminLayout>

                <div className="text-center mt-5">

                    <div className="spinner-border text-primary"></div>

                </div>

            </AdminLayout>

        );

    }

    return (

        <AdminLayout>

            <div className="container mt-4">

                <div className="card shadow">

                    <div className="card-header bg-primary text-white">

                        <h3 className="mb-0">

                            OPD Bill Details

                        </h3>

                    </div>

                    <div className="card-body">

                        <div className="row mb-3">

                            <div className="col-md-6">

                                <h6>Bill Number</h6>

                                <p>{bill.billNumber}</p>

                            </div>

                            <div className="col-md-6">

                                <h6>Bill Date</h6>

                                <p>{bill.billDate}</p>

                            </div>

                        </div>

                        <div className="row mb-3">

                            <div className="col-md-6">

                                <h6>Patient Name</h6>

                                <p>{bill.patientName}</p>

                            </div>

                            <div className="col-md-6">

                                <h6>Appointment ID</h6>

                                <p>{bill.appointmentId}</p>

                            </div>

                        </div>

                        <div className="row mb-3">

                            <div className="col-md-6">

                                <h6>Consultation Fee</h6>

                                <h4 className="text-success">

                                    ₹ {bill.consultationFee}

                                </h4>

                            </div>

                            <div className="col-md-6">

                                <h6>Payment Mode</h6>

                                <p>{bill.paymentMode}</p>

                            </div>

                        </div>

                        <div className="row mb-4">

                            <div className="col-md-6">

                                <h6>Status</h6>

                                <span
                                    className={
                                        bill.paid
                                            ? "badge bg-success"
                                            : "badge bg-danger"
                                    }
                                >

                                    {
                                        bill.paid
                                            ? "PAID"
                                            : "UNPAID"
                                    }

                                </span>

                            </div>

                        </div>

                        <hr />

                        <div className="d-flex justify-content-between">

                            <button
                                className="btn btn-secondary"
                                onClick={() => navigate("/opd-bills")}
                            >

                                Back

                            </button>

                            <button
                                className="btn btn-success"
                                onClick={() => window.print()}
                            >

                                Print Bill

                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </AdminLayout>

    );

}

export default OpdBillDetails;
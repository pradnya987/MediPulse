import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import PharmacistLayout from "../../layouts/PharmacistLayout";
import { getAllBills } from "../../services/billService";

function BillHistory() {

    const [bills, setBills] = useState([]);

    useEffect(() => {

        loadBills();

    }, []);

    const loadBills = async () => {

        try {

            const data = await getAllBills();

            setBills(data);

        } catch (error) {

            console.error(error);

        }

    };

    return (

        <PharmacistLayout>

            <div className="container">

                <div className="card shadow">

                    <div className="card-header bg-success text-white">

                        <h3>Medicine Bills</h3>

                    </div>

                    <div className="card-body">

                        <table className="table table-bordered table-hover">

                            <thead className="table-dark">

                                <tr>

                                    <th>Bill No</th>
                                    <th>Patient</th>
                                    <th>Date</th>
                                    <th>Total</th>
                                    <th>Status</th>
                                    <th>Action</th>

                                </tr>

                            </thead>

                            <tbody>

                                {

                                    bills.map(bill => (

                                        <tr key={bill.billId}>

                                            <td>{bill.billNumber}</td>

                                            <td>{bill.patientName}</td>

                                            <td>{bill.billDate}</td>

                                            <td>

                                                ₹ {bill.totalAmount}

                                            </td>

                                            <td>

                                                {

                                                    bill.paid ?

                                                        <span className="badge bg-success">

                                                            Paid

                                                        </span>

                                                        :

                                                        <span className="badge bg-danger">

                                                            Pending

                                                        </span>

                                                }

                                            </td>

                                            <td>

                                                <Link
                                                    className="btn btn-primary btn-sm"
                                                    to={`/pharmacist/bills/${bill.billId}`}
                                                 >
                                                   View
                                                </Link>

                                            </td>

                                        </tr>

                                    ))

                                }

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </PharmacistLayout>

    );

}

export default BillHistory;
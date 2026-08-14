import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import PharmacistLayout from "../../layouts/PharmacistLayout";
import { getAllBills } from "../../services/billService";

function Bills() {

    const [bills, setBills] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadBills();
    }, []);

    const loadBills = async () => {

        try {

            const data = await getAllBills();
            setBills(data);

        } catch (error) {

            console.error(error);
            alert("Unable to load bills.");

        }

    };

    const filteredBills = bills.filter(
        (bill) =>
            bill.billNumber.toLowerCase().includes(search.toLowerCase()) ||
            bill.patientName.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <PharmacistLayout>

            <div className="container-fluid">

                <div className="d-flex justify-content-between align-items-center mb-3">

                    <h2>Medicine Bills</h2>

                    <input
                        type="text"
                        className="form-control w-25"
                        placeholder="Search..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                </div>

                <div className="card shadow">

                    <div className="card-body">

                        <table className="table table-bordered table-hover">

                            <thead className="table-dark">

                                <tr>

                                    <th>Bill No.</th>
                                    <th>Patient</th>
                                    <th>Date</th>
                                    <th>Total</th>
                                    <th>Payment</th>
                                    <th>Status</th>
                                    <th>Action</th>

                                </tr>

                            </thead>

                            <tbody>

                                {filteredBills.map((bill) => (

                                    <tr key={bill.billId}>

                                        <td>{bill.billNumber}</td>

                                        <td>{bill.patientName}</td>

                                        <td>{bill.billDate}</td>

                                        <td>₹ {bill.totalAmount}</td>

                                        <td>{bill.paymentMode}</td>

                                        <td>

                                            {bill.paid ? (

                                                <span className="badge bg-success">
                                                    Paid
                                                </span>

                                            ) : (

                                                <span className="badge bg-danger">
                                                    Pending
                                                </span>

                                            )}

                                        </td>

                                        <td>

                                            <Link
                                                to={`/pharmacist/bills/${bill.billId}`}
                                                className="btn btn-primary btn-sm"
                                            >
                                                View
                                            </Link>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </PharmacistLayout>

    );

}

export default Bills;
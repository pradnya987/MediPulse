import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

import AdminLayout from "../../layouts/AdminLayout";
import ReceptionistLayout from "../../layouts/ReceptionistLayout";

import {
    getAllBills,
    deleteBill
} from "../../services/billService";

function BillList() {

    const navigate = useNavigate();

    const role = localStorage.getItem("role");

    const Layout =
        role === "RECEPTIONIST"
            ? ReceptionistLayout
            : AdminLayout;

    const [bills, setBills] = useState([]);
    const [filteredBills, setFilteredBills] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {

        loadBills();

    }, []);

    const loadBills = async () => {

        try {

            const data = await getAllBills();

            setBills(data);

            setFilteredBills(data);

        } catch (error) {

            console.error(error);

            Swal.fire(
                "Error",
                "Unable to load bills.",
                "error"
            );

        }

    };

    const handleSearch = (keyword) => {

        setSearch(keyword);

        const filtered = bills.filter(bill =>

            bill.billNumber
                .toLowerCase()
                .includes(keyword.toLowerCase())

            ||

            bill.patientName
                .toLowerCase()
                .includes(keyword.toLowerCase())

        );

        setFilteredBills(filtered);

    };

    const handleDelete = async (id) => {

        const result = await Swal.fire({

            title: "Delete Bill?",

            text: "This action cannot be undone.",

            icon: "warning",

            showCancelButton: true,

            confirmButtonColor: "#d33",

            confirmButtonText: "Delete"

        });

        if (!result.isConfirmed)
            return;

        try {

            await deleteBill(id);

            Swal.fire(
                "Deleted",
                "Bill deleted successfully.",
                "success"
            );

            loadBills();

        } catch (error) {

            console.error(error);

            Swal.fire(
                "Error",
                "Unable to delete bill.",
                "error"
            );

        }

    };

    const exportExcel = () => {

        const rows = filteredBills.map(bill => ({

            BillNo: bill.billNumber,

            Patient: bill.patientName,

            Date: bill.billDate,

            PaymentMode: bill.paymentMode,

            Paid: bill.paid,

            Total: bill.totalAmount

        }));

        const worksheet =
            XLSX.utils.json_to_sheet(rows);

        const workbook =
            XLSX.utils.book_new();

        XLSX.utils.book_append_sheet(
            workbook,
            worksheet,
            "Bills"
        );

        const buffer =
            XLSX.write(workbook, {
                bookType: "xlsx",
                type: "array"
            });

        saveAs(

            new Blob([buffer]),

            "Bills.xlsx"

        );

    };

    const exportPDF = () => {

        const doc = new jsPDF();

        doc.text("Bill Report", 14, 20);

        autoTable(doc, {

            startY: 30,

            head: [[

                "Bill",

                "Patient",

                "Date",

                "Mode",

                "Paid",

                "Total"

            ]],

            body: filteredBills.map(bill => [

                bill.billNumber,

                bill.patientName,

                bill.billDate,

                bill.paymentMode,

                bill.paid ? "YES" : "NO",

                "₹ " + bill.totalAmount

            ])

        });

        doc.save("Bills.pdf");

    };

    return (

        <Layout>

            <div className="container-fluid">

                <div className="d-flex justify-content-between mb-4">

                    <h2>Billing Management</h2>

                    <div>

                        <button
                            className="btn btn-success me-2"
                            onClick={exportExcel}
                        >
                            Excel
                        </button>

                        <button
                            className="btn btn-danger me-2"
                            onClick={exportPDF}
                        >
                            PDF
                        </button>

                        <button
                            className="btn btn-primary"
                            onClick={() => navigate("/bills/add")}
                        >
                            + New Bill
                        </button>

                    </div>

                </div>

                <input

                    className="form-control mb-4"

                    placeholder="Search by Bill No or Patient"

                    value={search}

                    onChange={(e) =>
                        handleSearch(e.target.value)
                    }

                />

                <table className="table table-bordered table-hover shadow">

                    <thead className="table-dark">

                        <tr>

                            <th>Bill No</th>

                            <th>Patient</th>

                            <th>Date</th>

                            <th>Payment</th>

                            <th>Status</th>

                            <th>Total</th>

                            <th>Actions</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            filteredBills.length === 0 ?

                                (

                                    <tr>

                                        <td
                                            colSpan="7"
                                            className="text-center"
                                        >

                                            No Bills Found

                                        </td>

                                    </tr>

                                )

                                :

                                filteredBills.map(bill => (

                                    <tr key={bill.billId}>

                                        <td>

                                            {bill.billNumber}

                                        </td>

                                        <td>

                                            {bill.patientName}

                                        </td>

                                        <td>

                                            {bill.billDate}

                                        </td>

                                        <td>

                                            {bill.paymentMode}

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

                                        <td className="fw-bold text-success">

                                            ₹ {bill.totalAmount}

                                        </td>

                                        <td>

                                            <button

                                                className="btn btn-info btn-sm me-2"

                                                onClick={() =>
                                                    navigate(
                                                        `/bills/${bill.billId}`
                                                    )
                                                }

                                            >

                                                View

                                            </button>

                                            <button

                                                className="btn btn-danger btn-sm"

                                                onClick={() =>
                                                    handleDelete(bill.billId)
                                                }

                                            >

                                                Delete

                                            </button>

                                        </td>

                                    </tr>

                                ))

                        }

                    </tbody>

                </table>

            </div>

        </Layout>

    );

}

export default BillList;
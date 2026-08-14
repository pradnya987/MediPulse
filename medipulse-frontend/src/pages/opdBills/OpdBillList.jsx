import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

import AdminLayout from "../../layouts/AdminLayout";

import {
    getAllOpdBills,
    deleteOpdBill
} from "../../services/opdBillService";

function OpdBillList() {

    const navigate = useNavigate();

    const [bills, setBills] = useState([]);

    const [filteredBills, setFilteredBills] = useState([]);

    const [search, setSearch] = useState("");

    const [sortBy, setSortBy] = useState("");

    useEffect(() => {
        loadBills();
    }, []);

    const loadBills = async () => {

        try {

            const data = await getAllOpdBills();

            setBills(data);

            setFilteredBills(data);

        } catch (error) {

            console.error(error);

            Swal.fire(
                "Error",
                "Unable to load OPD Bills",
                "error"
            );

        }

    };

    const handleSearch = (keyword) => {

        setSearch(keyword);

        const filtered = bills.filter((bill) =>

            bill.patientName
                .toLowerCase()
                .includes(keyword.toLowerCase())

            ||

            bill.billNumber
                .toLowerCase()
                .includes(keyword.toLowerCase())

        );

        setFilteredBills(filtered);

    };

    const handleSort = (value) => {

        setSortBy(value);

        let sorted = [...filteredBills];

        if (value === "patient") {

            sorted.sort((a, b) =>
                a.patientName.localeCompare(b.patientName)
            );

        }

        if (value === "date") {

            sorted.sort((a, b) =>
                new Date(a.billDate) - new Date(b.billDate)
            );

        }

        if (value === "payment") {

            sorted.sort((a, b) =>
                a.paymentMode.localeCompare(b.paymentMode)
            );

        }

        setFilteredBills(sorted);

    };

    const exportExcel = () => {

        const data = filteredBills.map((bill) => ({

            BillNo: bill.billNumber,

            Patient: bill.patientName,

            Date: bill.billDate,

            ConsultationFee: bill.consultationFee,

            PaymentMode: bill.paymentMode,

            Paid: bill.paid ? "YES" : "NO"

        }));

        const worksheet =
            XLSX.utils.json_to_sheet(data);

        const workbook =
            XLSX.utils.book_new();

        XLSX.utils.book_append_sheet(
            workbook,
            worksheet,
            "OPD Bills"
        );

        const buffer =
            XLSX.write(workbook, {
                bookType: "xlsx",
                type: "array"
            });

        saveAs(
            new Blob([buffer]),
            "OPD_Bills.xlsx"
        );

    };

    const exportPDF = () => {

        const doc = new jsPDF();

        doc.setFontSize(18);

        doc.text(
            "OPD Bill Report",
            14,
            20
        );

        const rows = filteredBills.map((bill) => [

            bill.billNumber,

            bill.patientName,

            bill.billDate,

            bill.consultationFee,

            bill.paymentMode,

            bill.paid ? "YES" : "NO"

        ]);

        autoTable(doc, {

            startY: 30,

            head: [[
                "Bill No",
                "Patient",
                "Date",
                "Fee",
                "Payment",
                "Paid"
            ]],

            body: rows

        });

        doc.save("OPD_Bills.pdf");

    };

    const handleDelete = async (id) => {

        const result = await Swal.fire({

            title: "Delete Bill?",

            icon: "warning",

            showCancelButton: true,

            confirmButtonText: "Delete"

        });

        if (!result.isConfirmed)
            return;

        try {

            await deleteOpdBill(id);

            Swal.fire(
                "Deleted",
                "Bill Deleted Successfully",
                "success"
            );

            loadBills();

        } catch (error) {

            Swal.fire(
                "Error",
                "Unable to delete bill",
                "error"
            );

        }

    };

    return (

        <AdminLayout>

            <div className="container-fluid">

                <div className="d-flex justify-content-between mb-4">

                    <h2>OPD Bills</h2>

                    <div>

                        <button
                            className="btn btn-success me-2"
                            onClick={exportExcel}
                        >
                            Excel
                        </button>

                        <button
                            className="btn btn-danger"
                            onClick={exportPDF}
                        >
                            PDF
                        </button>

                    </div>

                </div>

                <input
                    className="form-control mb-3"
                    placeholder="Search Bill..."
                    value={search}
                    onChange={(e) =>
                        handleSearch(e.target.value)
                    }
                />

                <select
                    className="form-select mb-3"
                    value={sortBy}
                    onChange={(e) =>
                        handleSort(e.target.value)
                    }
                >
                    <option value="">
                        Sort
                    </option>

                    <option value="patient">
                        Patient
                    </option>

                    <option value="date">
                        Date
                    </option>

                    <option value="payment">
                        Payment Mode
                    </option>

                </select>

                <table className="table table-bordered table-hover shadow">

                    <thead className="table-dark">

                        <tr>

                            <th>Bill No</th>

                            <th>Patient</th>

                            <th>Date</th>

                            <th>Consultation Fee</th>

                            <th>Payment</th>

                            <th>Paid</th>

                            <th>Actions</th>

                        </tr>

                    </thead>

                    <tbody>

                        {
                            filteredBills.length === 0 ?

                                <tr>

                                    <td
                                        colSpan="7"
                                        className="text-center"
                                    >

                                        No Bills Found

                                    </td>

                                </tr>

                                :

                                filteredBills.map((bill) => (

                                    <tr key={bill.opdBillId}>

                                        <td>{bill.billNumber}</td>

                                        <td>{bill.patientName}</td>

                                        <td>{bill.billDate}</td>

                                        <td>₹ {bill.consultationFee}</td>

                                        <td>{bill.paymentMode}</td>

                                        <td>

                                            {
                                                bill.paid
                                                    ? "YES"
                                                    : "NO"
                                            }

                                        </td>

                                        <td>

                                            <button
                                                className="btn btn-info btn-sm me-2"
                                                onClick={() =>
                                                    navigate(`/opd-bills/${bill.opdBillId}`)
                                                }
                                            >
                                                View
                                            </button>

                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() =>
                                                    handleDelete(bill.opdBillId)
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

        </AdminLayout>

    );

}

export default OpdBillList;
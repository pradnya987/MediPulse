import { useEffect, useState } from "react";

import {
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer
} from "recharts";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";

import AdminLayout from "../../layouts/AdminLayout";
import { getReport } from "../../services/reportService";


function Reports() {

    const [report, setReport] = useState({
        totalPatients: 0,
        totalDoctors: 0,
        totalMedicines: 0,
        totalAppointments: 0,

        completedAppointments: 0,
        bookedAppointments: 0,
        cancelledAppointments: 0,

        totalRevenue: 0,
        paidRevenue: 0,
        pendingRevenue: 0,

        lowStockMedicines: 0
    });


    const [loading, setLoading] = useState(true);


    useEffect(() => {

        loadReport();

    }, []);


    const loadReport = async () => {

        try {

            const data = await getReport();

            setReport(data);

        } catch (error) {

            console.error("Failed to load report:", error);

            alert("Failed to load hospital reports.");

        } finally {

            setLoading(false);

        }

    };


    // =====================================================
    // Appointment Chart Data
    // =====================================================

    const appointmentData = [

        {
            name: "Booked",
            value: report.bookedAppointments
        },

        {
            name: "Cancelled",
            value: report.cancelledAppointments
        },

        {
            name: "Completed",
            value: report.completedAppointments
        }

    ];


    // =====================================================
    // Revenue Chart Data
    // =====================================================

    const revenueData = [

        {
            name: "Total Revenue",
            amount: report.totalRevenue
        },

        {
            name: "Paid Revenue",
            amount: report.paidRevenue
        },

        {
            name: "Pending Revenue",
            amount: report.pendingRevenue
        }

    ];


    // =====================================================
    // PDF EXPORT
    // =====================================================

    const downloadPDF = () => {

        const doc = new jsPDF();


        // Hospital Header
        doc.setFontSize(20);

        doc.text(
            "MediPulse Hospital",
            14,
            18
        );


        doc.setFontSize(11);

        doc.text(
            "Hospital Management System",
            14,
            26
        );

        doc.text(
            "Nashik, Maharashtra",
            14,
            33
        );

        doc.text(
            "Phone: +91 9876543210",
            14,
            40
        );


        doc.line(
            14,
            45,
            195,
            45
        );


        doc.setFontSize(16);

        doc.text(
            "Hospital Report",
            14,
            57
        );


        // Summary table
        autoTable(doc, {

            startY: 65,

            head: [
                [
                    "Category",
                    "Value"
                ]
            ],

            body: [

                [
                    "Total Patients",
                    report.totalPatients
                ],

                [
                    "Total Doctors",
                    report.totalDoctors
                ],

                [
                    "Total Medicines",
                    report.totalMedicines
                ],

                [
                    "Total Appointments",
                    report.totalAppointments
                ],

                [
                    "Completed Appointments",
                    report.completedAppointments
                ],

                [
                    "Booked Appointments",
                    report.bookedAppointments
                ],

                [
                    "Cancelled Appointments",
                    report.cancelledAppointments
                ],

                [
                    "Total Revenue",
                    `₹ ${report.totalRevenue}`
                ],

                [
                    "Paid Revenue",
                    `₹ ${report.paidRevenue}`
                ],

                [
                    "Pending Revenue",
                    `₹ ${report.pendingRevenue}`
                ],

                [
                    "Low Stock Medicines",
                    report.lowStockMedicines
                ]

            ]

        });


        let finalY =
            doc.lastAutoTable.finalY + 15;


        // Appointment section
        doc.setFontSize(14);

        doc.text(
            "Appointment Summary",
            14,
            finalY
        );


        finalY += 8;


        autoTable(doc, {

            startY: finalY,

            head: [
                [
                    "Status",
                    "Count"
                ]
            ],

            body: [

                [
                    "Booked",
                    report.bookedAppointments
                ],

                [
                    "Completed",
                    report.completedAppointments
                ],

                [
                    "Cancelled",
                    report.cancelledAppointments
                ]

            ]

        });


        finalY =
            doc.lastAutoTable.finalY + 15;


        // Revenue section
        doc.setFontSize(14);

        doc.text(
            "Revenue Summary",
            14,
            finalY
        );


        finalY += 8;


        autoTable(doc, {

            startY: finalY,

            head: [
                [
                    "Revenue Type",
                    "Amount"
                ]
            ],

            body: [

                [
                    "Total Revenue",
                    `₹ ${report.totalRevenue}`
                ],

                [
                    "Paid Revenue",
                    `₹ ${report.paidRevenue}`
                ],

                [
                    "Pending Revenue",
                    `₹ ${report.pendingRevenue}`
                ]

            ]

        });


        finalY =
            doc.lastAutoTable.finalY + 20;


        doc.setFontSize(10);

        doc.text(
            "Generated by MediPulse Hospital Management System",
            14,
            finalY
        );


        doc.save(
            "MediPulse-Hospital-Report.pdf"
        );

    };


    // =====================================================
    // EXCEL EXPORT
    // =====================================================

    const exportExcel = () => {

        const reportData = [

            {
                Category: "Total Patients",
                Value: report.totalPatients
            },

            {
                Category: "Total Doctors",
                Value: report.totalDoctors
            },

            {
                Category: "Total Medicines",
                Value: report.totalMedicines
            },

            {
                Category: "Total Appointments",
                Value: report.totalAppointments
            },

            {
                Category: "Completed Appointments",
                Value: report.completedAppointments
            },

            {
                Category: "Booked Appointments",
                Value: report.bookedAppointments
            },

            {
                Category: "Cancelled Appointments",
                Value: report.cancelledAppointments
            },

            {
                Category: "Total Revenue",
                Value: report.totalRevenue
            },

            {
                Category: "Paid Revenue",
                Value: report.paidRevenue
            },

            {
                Category: "Pending Revenue",
                Value: report.pendingRevenue
            },

            {
                Category: "Low Stock Medicines",
                Value: report.lowStockMedicines
            }

        ];


        const worksheet =
            XLSX.utils.json_to_sheet(
                reportData
            );


        const workbook =
            XLSX.utils.book_new();


        XLSX.utils.book_append_sheet(
            workbook,
            worksheet,
            "Hospital Report"
        );


        XLSX.writeFile(
            workbook,
            "MediPulse-Hospital-Report.xlsx"
        );

    };


    // =====================================================
    // LOADING
    // =====================================================

    if (loading) {

        return (

            <AdminLayout>

                <div className="container mt-5 text-center">

                    <div className="spinner-border text-primary"></div>

                    <p className="mt-3">
                        Loading hospital reports...
                    </p>

                </div>

            </AdminLayout>

        );

    }


    // =====================================================
    // PAGE
    // =====================================================

    return (

        <AdminLayout>

            <div className="container-fluid">

                {/* ================= HEADER ================= */}

                <div className="d-flex justify-content-between align-items-center mb-4">

                    <div>

                        <h2>

                            📊 Hospital Reports

                        </h2>

                        <p className="text-muted mb-0">

                            Overview of hospital activities and revenue

                        </p>

                    </div>


                    <div>

                        <button
                            className="btn btn-danger me-2"
                            onClick={downloadPDF}
                        >

                            📄 Download PDF

                        </button>


                        <button
                            className="btn btn-success"
                            onClick={exportExcel}
                        >

                            📊 Export Excel

                        </button>

                    </div>

                </div>


                {/* ================= SUMMARY CARDS ================= */}

                <div className="row">

                    {/* Patients */}

                    <div className="col-md-3 mb-4">

                        <div className="card shadow h-100">

                            <div className="card-body">

                                <h5 className="text-secondary">

                                    👤 Total Patients

                                </h5>

                                <h2 className="text-success">

                                    {report.totalPatients}

                                </h2>

                            </div>

                        </div>

                    </div>


                    {/* Doctors */}

                    <div className="col-md-3 mb-4">

                        <div className="card shadow h-100">

                            <div className="card-body">

                                <h5 className="text-secondary">

                                    👨‍⚕️ Total Doctors

                                </h5>

                                <h2 className="text-primary">

                                    {report.totalDoctors}

                                </h2>

                            </div>

                        </div>

                    </div>


                    {/* Medicines */}

                    <div className="col-md-3 mb-4">

                        <div className="card shadow h-100">

                            <div className="card-body">

                                <h5 className="text-secondary">

                                    💊 Total Medicines

                                </h5>

                                <h2 className="text-warning">

                                    {report.totalMedicines}

                                </h2>

                            </div>

                        </div>

                    </div>


                    {/* Appointments */}

                    <div className="col-md-3 mb-4">

                        <div className="card shadow h-100">

                            <div className="card-body">

                                <h5 className="text-secondary">

                                    📅 Total Appointments

                                </h5>

                                <h2 className="text-danger">

                                    {report.totalAppointments}

                                </h2>

                            </div>

                        </div>

                    </div>

                </div>


                {/* ================= REPORT ROW ================= */}

                <div className="row">


                    {/* Appointment Report */}

                    <div className="col-md-6 mb-4">

                        <div className="card shadow">

                            <div className="card-header bg-primary text-white">

                                <h4 className="mb-0">

                                    📅 Appointment Report

                                </h4>

                            </div>


                            <div className="card-body">

                                <div className="d-flex justify-content-between mb-4">

                                    <span>
                                        Total Appointments
                                    </span>

                                    <strong>
                                        {report.totalAppointments}
                                    </strong>

                                </div>


                                <div className="d-flex justify-content-between mb-4">

                                    <span>
                                        Completed
                                    </span>

                                    <strong className="text-success">

                                        {report.completedAppointments}

                                    </strong>

                                </div>


                                <div className="d-flex justify-content-between mb-4">

                                    <span>
                                        Booked
                                    </span>

                                    <strong className="text-primary">

                                        {report.bookedAppointments}

                                    </strong>

                                </div>


                                <div className="d-flex justify-content-between">

                                    <span>
                                        Cancelled
                                    </span>

                                    <strong className="text-danger">

                                        {report.cancelledAppointments}

                                    </strong>

                                </div>

                            </div>

                        </div>

                    </div>


                    {/* Revenue Report */}

                    <div className="col-md-6 mb-4">

                        <div className="card shadow">

                            <div className="card-header bg-success text-white">

                                <h4 className="mb-0">

                                    💰 Revenue Report

                                </h4>

                            </div>


                            <div className="card-body">

                                <div className="d-flex justify-content-between mb-4">

                                    <span>
                                        Total Revenue
                                    </span>

                                    <strong>

                                        ₹ {report.totalRevenue}

                                    </strong>

                                </div>


                                <div className="d-flex justify-content-between mb-4">

                                    <span>
                                        Paid Revenue
                                    </span>

                                    <strong className="text-success">

                                        ₹ {report.paidRevenue}

                                    </strong>

                                </div>


                                <div className="d-flex justify-content-between">

                                    <span>
                                        Pending Revenue
                                    </span>

                                    <strong className="text-danger">

                                        ₹ {report.pendingRevenue}

                                    </strong>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>


                {/* ================= MEDICINE REPORT ================= */}

                <div className="row">

                    <div className="col-md-6 mb-4">

                        <div className="card shadow">

                            <div className="card-header bg-warning">

                                <h4 className="mb-0">

                                    💊 Medicine Report

                                </h4>

                            </div>


                            <div className="card-body">

                                <div className="d-flex justify-content-between mb-4">

                                    <span>
                                        Total Medicines
                                    </span>

                                    <strong>

                                        {report.totalMedicines}

                                    </strong>

                                </div>


                                <div className="d-flex justify-content-between">

                                    <span>
                                        Low Stock Medicines
                                    </span>

                                    <strong className="text-danger">

                                        {report.lowStockMedicines}

                                    </strong>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>


                {/* ================= CHARTS ================= */}

                <div className="row">


                    {/* Appointment Pie Chart */}

                    <div className="col-md-6 mb-4">

                        <div className="card shadow">

                            <div className="card-header bg-dark text-white">

                                <h4 className="mb-0">

                                    📊 Appointment Status

                                </h4>

                            </div>


                            <div className="card-body">

                                <ResponsiveContainer
                                    width="100%"
                                    height={350}
                                >

                                    <PieChart>

                                        <Pie
                                            data={appointmentData}
                                            dataKey="value"
                                            nameKey="name"
                                            cx="50%"
                                            cy="50%"
                                            outerRadius={130}
                                            label
                                        >

                                            <Cell fill="#0d6efd" />

                                            <Cell fill="#dc3545" />

                                            <Cell fill="#198754" />

                                        </Pie>


                                        <Tooltip />

                                        <Legend />

                                    </PieChart>

                                </ResponsiveContainer>

                            </div>

                        </div>

                    </div>


                    {/* Revenue Bar Chart */}

                    <div className="col-md-6 mb-4">

                        <div className="card shadow">

                            <div className="card-header bg-success text-white">

                                <h4 className="mb-0">

                                    💰 Revenue Analysis

                                </h4>

                            </div>


                            <div className="card-body">

                                <ResponsiveContainer
                                    width="100%"
                                    height={350}
                                >

                                    <BarChart
                                        data={revenueData}
                                    >

                                        <CartesianGrid
                                            strokeDasharray="3 3"
                                        />


                                        <XAxis
                                            dataKey="name"
                                        />


                                        <YAxis />


                                        <Tooltip
                                            formatter={(value) =>
                                                `₹ ${value}`
                                            }
                                        />


                                        <Legend />


                                        <Bar
                                            dataKey="amount"
                                            name="Amount (₹)"
                                            fill="#198754"
                                        />

                                    </BarChart>

                                </ResponsiveContainer>

                            </div>

                        </div>

                    </div>

                </div>


            </div>

        </AdminLayout>

    );

}


export default Reports;
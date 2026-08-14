import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Legend
} from "recharts";

import AdminLayout from "../../layouts/AdminLayout";
import { getDashboard } from "../../services/adminService";

function Dashboard() {

    const [dashboard, setDashboard] = useState({
        totalDoctors: 0,
        totalPatients: 0,
        totalMedicines: 0,
        totalAppointments: 0,
        lowStockMedicines: []
    });

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadDashboard();

    }, []);

    const loadDashboard = async () => {

        try {

            const data = await getDashboard();

            setDashboard({
                totalDoctors: data.totalDoctors ?? 0,
                totalPatients: data.totalPatients ?? 0,
                totalMedicines: data.totalMedicines ?? 0,
                totalAppointments: data.totalAppointments ?? 0,
                lowStockMedicines: data.lowStockMedicines ?? []
            });

        } catch (error) {

            console.error("Dashboard Error:", error);

            alert("Failed to load dashboard data.");

        } finally {

            setLoading(false);

        }

    };

    // ==============================
    // Hospital Statistics Chart
    // ==============================

    const statisticsData = [

        {
            name: "Doctors",
            value: dashboard.totalDoctors
        },

        {
            name: "Patients",
            value: dashboard.totalPatients
        },

        {
            name: "Medicines",
            value: dashboard.totalMedicines
        },

        {
            name: "Appointments",
            value: dashboard.totalAppointments
        }

    ];

    // ==============================
    // Medicine Stock Chart
    // ==============================

    const availableMedicineCount =
        Math.max(
            dashboard.totalMedicines -
            dashboard.lowStockMedicines.length,
            0
        );

    const stockData = [

        {
            name: "Normal Stock",
            value: availableMedicineCount
        },

        {
            name: "Low Stock",
            value: dashboard.lowStockMedicines.length
        }

    ];

    const PIE_COLORS = [
        "#198754",
        "#dc3545"
    ];

    return (

        <AdminLayout>

            <div className="container-fluid">

                {/* ==============================
                    PAGE HEADER
                ============================== */}

                <div className="mb-4">

                    <h2 className="fw-bold">

                        Admin Dashboard

                    </h2>

                    <p className="text-muted">

                        Welcome to MediPulse Hospital Management System

                    </p>

                </div>


                {/* ==============================
                    STATISTICS CARDS
                ============================== */}

                <div className="row">

                    {/* Doctors */}

                    <div className="col-md-3 mb-4">

                        <div className="card bg-primary text-white shadow h-100">

                            <div className="card-body">

                                <div className="d-flex justify-content-between align-items-center">

                                    <div>

                                        <h6 className="text-uppercase">

                                            Doctors

                                        </h6>

                                        <h2 className="fw-bold">

                                            {loading
                                                ? "..."
                                                : dashboard.totalDoctors}

                                        </h2>

                                    </div>

                                    <div
                                        style={{
                                            fontSize: "45px"
                                        }}
                                    >
                                        👨‍⚕️
                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>


                    {/* Patients */}

                    <div className="col-md-3 mb-4">

                        <div className="card bg-success text-white shadow h-100">

                            <div className="card-body">

                                <div className="d-flex justify-content-between align-items-center">

                                    <div>

                                        <h6 className="text-uppercase">

                                            Patients

                                        </h6>

                                        <h2 className="fw-bold">

                                            {loading
                                                ? "..."
                                                : dashboard.totalPatients}

                                        </h2>

                                    </div>

                                    <div
                                        style={{
                                            fontSize: "45px"
                                        }}
                                    >
                                        👤
                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>


                    {/* Medicines */}

                    <div className="col-md-3 mb-4">

                        <div className="card bg-warning text-dark shadow h-100">

                            <div className="card-body">

                                <div className="d-flex justify-content-between align-items-center">

                                    <div>

                                        <h6 className="text-uppercase">

                                            Medicines

                                        </h6>

                                        <h2 className="fw-bold">

                                            {loading
                                                ? "..."
                                                : dashboard.totalMedicines}

                                        </h2>

                                    </div>

                                    <div
                                        style={{
                                            fontSize: "45px"
                                        }}
                                    >
                                        💊
                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>


                    {/* Appointments */}

                    <div className="col-md-3 mb-4">

                        <div className="card bg-danger text-white shadow h-100">

                            <div className="card-body">

                                <div className="d-flex justify-content-between align-items-center">

                                    <div>

                                        <h6 className="text-uppercase">

                                            Appointments

                                        </h6>

                                        <h2 className="fw-bold">

                                            {loading
                                                ? "..."
                                                : dashboard.totalAppointments}

                                        </h2>

                                    </div>

                                    <div
                                        style={{
                                            fontSize: "45px"
                                        }}
                                    >
                                        📅
                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>


                {/* ==============================
                    CHARTS
                ============================== */}

                <div className="row">

                    {/* Hospital Statistics */}

                    <div className="col-md-7 mb-4">

                        <div className="card shadow h-100">

                            <div className="card-header bg-primary text-white">

                                <h5 className="mb-0">

                                    📊 Hospital Statistics

                                </h5>

                            </div>

                            <div className="card-body">

                                <ResponsiveContainer
                                    width="100%"
                                    height={320}
                                >

                                    <BarChart
                                        data={statisticsData}
                                    >

                                        <CartesianGrid
                                            strokeDasharray="3 3"
                                        />

                                        <XAxis
                                            dataKey="name"
                                        />

                                        <YAxis />

                                        <Tooltip />

                                        <Bar
                                            dataKey="value"
                                            name="Count"
                                            fill="#0d6efd"
                                            radius={[6, 6, 0, 0]}
                                        />

                                    </BarChart>

                                </ResponsiveContainer>

                            </div>

                        </div>

                    </div>


                    {/* Medicine Stock */}

                    <div className="col-md-5 mb-4">

                        <div className="card shadow h-100">

                            <div className="card-header bg-success text-white">

                                <h5 className="mb-0">

                                    💊 Medicine Stock Status

                                </h5>

                            </div>

                            <div className="card-body">

                                {
                                    dashboard.totalMedicines === 0 ?

                                        <div className="text-center text-muted mt-5">

                                            No medicines available.

                                        </div>

                                        :

                                        <ResponsiveContainer
                                            width="100%"
                                            height={320}
                                        >

                                            <PieChart>

                                                <Pie
                                                    data={stockData}
                                                    dataKey="value"
                                                    nameKey="name"
                                                    cx="50%"
                                                    cy="50%"
                                                    outerRadius={100}
                                                    label
                                                >

                                                    {
                                                        stockData.map(
                                                            (entry, index) => (

                                                                <Cell
                                                                    key={`cell-${index}`}
                                                                    fill={
                                                                        PIE_COLORS[index]
                                                                    }
                                                                />

                                                            )
                                                        )
                                                    }

                                                </Pie>

                                                <Tooltip />

                                                <Legend />

                                            </PieChart>

                                        </ResponsiveContainer>

                                }

                            </div>

                        </div>

                    </div>

                </div>


                {/* ==============================
                    LOW STOCK MEDICINES
                ============================== */}

                <div className="card shadow mb-4">

                    <div className="card-header bg-warning d-flex justify-content-between align-items-center">

                        <h5 className="mb-0 fw-bold">

                            ⚠️ Low Stock Medicines

                        </h5>

                        <Link
                            to="/medicines"
                            className="btn btn-dark btn-sm"
                        >

                            Manage Medicines

                        </Link>

                    </div>

                    <div className="card-body">

                        {
                            dashboard.lowStockMedicines.length === 0 ?

                                <div className="alert alert-success mb-0">

                                    ✅ All medicines have sufficient stock.

                                </div>

                                :

                                <div className="table-responsive">

                                    <table className="table table-bordered table-hover align-middle">

                                        <thead className="table-dark">

                                            <tr>

                                                <th>#</th>

                                                <th>Medicine</th>

                                                <th>Manufacturer</th>

                                                <th>Batch Number</th>

                                                <th>Available Stock</th>

                                                <th>Minimum Stock</th>

                                                <th>Status</th>

                                            </tr>

                                        </thead>

                                        <tbody>

                                            {
                                                dashboard.lowStockMedicines.map(
                                                    (medicine, index) => (

                                                        <tr
                                                            key={
                                                                medicine.medicineId
                                                            }
                                                        >

                                                            <td>

                                                                {index + 1}

                                                            </td>

                                                            <td className="fw-bold">

                                                                {
                                                                    medicine.medicineName
                                                                }

                                                            </td>

                                                            <td>

                                                                {
                                                                    medicine.manufacturer
                                                                }

                                                            </td>

                                                            <td>

                                                                {
                                                                    medicine.batchNumber ||
                                                                    "-"
                                                                }

                                                            </td>

                                                            <td>

                                                                <span className="badge bg-danger">

                                                                    {
                                                                        medicine.stockQuantity
                                                                    }

                                                                </span>

                                                            </td>

                                                            <td>

                                                                {
                                                                    medicine.minimumStock
                                                                }

                                                            </td>

                                                            <td>

                                                                <span className="badge bg-warning text-dark">

                                                                    ⚠️ Low Stock

                                                                </span>

                                                            </td>

                                                        </tr>

                                                    )
                                                )
                                            }

                                        </tbody>

                                    </table>

                                </div>

                        }

                    </div>

                </div>


                {/* ==============================
                    QUICK ACTIONS
                ============================== */}

                <div className="card shadow mb-5">

                    <div className="card-header bg-primary text-white">

                        <h5 className="mb-0">

                            ⚡ Quick Actions

                        </h5>

                    </div>

                    <div className="card-body">

                        <div className="row">

                            <div className="col-md-3 mb-3">

                                <Link
                                    to="/doctors"
                                    className="btn btn-outline-primary w-100 py-3"
                                >

                                    👨‍⚕️
                                    <br />

                                    Manage Doctors

                                </Link>

                            </div>


                            <div className="col-md-3 mb-3">

                                <Link
                                    to="/patients"
                                    className="btn btn-outline-success w-100 py-3"
                                >

                                    👤
                                    <br />

                                    Manage Patients

                                </Link>

                            </div>


                            <div className="col-md-3 mb-3">

                                <Link
                                    to="/medicines"
                                    className="btn btn-outline-warning w-100 py-3"
                                >

                                    💊
                                    <br />

                                    Manage Medicines

                                </Link>

                            </div>


                            <div className="col-md-3 mb-3">

                                <Link
                                    to="/appointments"
                                    className="btn btn-outline-danger w-100 py-3"
                                >

                                    📅
                                    <br />

                                    Appointments

                                </Link>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </AdminLayout>

    );

}

export default Dashboard;
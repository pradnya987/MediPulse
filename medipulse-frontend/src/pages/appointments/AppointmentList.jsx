import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

import AdminLayout from "../../layouts/AdminLayout";

import {
    getAllAppointments,
    cancelAppointment
} from "../../services/appointmentService";

function AppointmentList() {

    const navigate = useNavigate();

    const [appointments, setAppointments] = useState([]);

    const [filteredAppointments, setFilteredAppointments] = useState([]);

    const [search, setSearch] = useState("");

    const [sortBy, setSortBy] = useState("");



    useEffect(() => {

        loadAppointments();

    }, []);




    const loadAppointments = async () => {

        try {

            const data = await getAllAppointments();

            setAppointments(data);

            setFilteredAppointments(data);

        }
        catch (error) {

            console.error(error);

            Swal.fire(
                "Error",
                "Failed to load appointments.",
                "error"
            );

        }

    };





    const handleSearch = (keyword) => {

        setSearch(keyword);

        const filtered = appointments.filter((appointment) =>

            appointment.patientName
                .toLowerCase()
                .includes(keyword.toLowerCase()) ||

            appointment.doctorName
                .toLowerCase()
                .includes(keyword.toLowerCase()) ||

            appointment.appointmentNumber
                .toLowerCase()
                .includes(keyword.toLowerCase())

        );

        setFilteredAppointments(filtered);

    };







    const handleSort = (value) => {

        setSortBy(value);

        let sorted = [...filteredAppointments];

        if (value === "date") {

            sorted.sort((a, b) =>

                new Date(a.appointmentDate) -
                new Date(b.appointmentDate)

            );

        }

        if (value === "patient") {

            sorted.sort((a, b) =>

                a.patientName.localeCompare(
                    b.patientName
                )

            );

        }

        if (value === "doctor") {

            sorted.sort((a, b) =>

                a.doctorName.localeCompare(
                    b.doctorName
                )

            );

        }

        if (value === "status") {

            sorted.sort((a, b) =>

                a.status.localeCompare(
                    b.status
                )

            );

        }

        setFilteredAppointments(sorted);

    };








    const exportExcel = () => {

        const data = filteredAppointments.map((appointment) => ({

            AppointmentNo:
                appointment.appointmentNumber,

            Patient:
                appointment.patientName,

            Doctor:
                appointment.doctorName,

            Date:
                appointment.appointmentDate,

            Time:
                appointment.appointmentTime,

            Token:
                appointment.tokenNumber,

            Status:
                appointment.status,

            Fee:
                appointment.consultationFee

        }));


        const worksheet =
            XLSX.utils.json_to_sheet(data);

        const workbook =
            XLSX.utils.book_new();

        XLSX.utils.book_append_sheet(
            workbook,
            worksheet,
            "Appointments"
        );

        const buffer =
            XLSX.write(
                workbook,
                {
                    bookType: "xlsx",
                    type: "array"
                }
            );

        const file =
            new Blob(
                [buffer],
                {
                    type:
                        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                }
            );

        saveAs(
            file,
            "Appointments.xlsx"
        );

    };







    const exportPDF = () => {

        const doc = new jsPDF();

        doc.setFontSize(18);

        doc.text(
            "Appointment Report",
            14,
            20
        );

        const rows = filteredAppointments.map((appointment) => [

            appointment.appointmentNumber,

            appointment.patientName,

            appointment.doctorName,

            appointment.appointmentDate,

            appointment.appointmentTime,

            appointment.status,

            "₹ " + appointment.consultationFee

        ]);

        autoTable(doc, {

            startY: 30,

            head: [[

                "Appointment",

                "Patient",

                "Doctor",

                "Date",

                "Time",

                "Status",

                "Fee"

            ]],

            body: rows

        });

        doc.save("Appointments.pdf");

    };








    const handleCancel = async (id) => {

        const result = await Swal.fire({

            title: "Cancel Appointment?",

            text: "Appointment will be cancelled.",

            icon: "warning",

            showCancelButton: true,

            confirmButtonText: "Yes",

            confirmButtonColor: "#d33"

        });

        if (!result.isConfirmed)
            return;

        try {

            await cancelAppointment(id);

            Swal.fire(

                "Success",

                "Appointment cancelled.",

                "success"

            );

            loadAppointments();

        }
        catch (error) {

            console.error(error);

            Swal.fire(
                "Error",
                "Unable to cancel appointment.",
                "error"
            );

        }

    };





    const getBadge = (status) => {

        switch (status) {

            case "BOOKED":

                return "badge bg-primary";

            case "COMPLETED":

                return "badge bg-success";

            case "CANCELLED":

                return "badge bg-danger";

            default:

                return "badge bg-secondary";

        }

    };
        return (

        <AdminLayout>

            <div className="container-fluid">

                <div className="d-flex justify-content-between mb-4">

                    <h2>
                        Appointment Management
                    </h2>

                    <div>

                        <button
                            className="btn btn-success me-2"
                            onClick={exportExcel}
                        >
                            📥 Excel
                        </button>

                        <button
                            className="btn btn-danger me-2"
                            onClick={exportPDF}
                        >
                            📄 PDF
                        </button>

                        <button
                            className="btn btn-primary"
                            onClick={() =>
                                navigate("/appointments/add")
                            }
                        >
                            + Book Appointment
                        </button>

                    </div>

                </div>





                <input
                    className="form-control mb-3"
                    placeholder="Search Appointment..."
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
                        Sort Appointment
                    </option>

                    <option value="patient">
                        Patient Name
                    </option>

                    <option value="doctor">
                        Doctor Name
                    </option>

                    <option value="date">
                        Appointment Date
                    </option>

                    <option value="status">
                        Status
                    </option>

                </select>






                <table className="table table-bordered table-hover shadow">

                    <thead className="table-dark">

                        <tr>

                            <th>No.</th>

                            <th>Patient</th>

                            <th>Doctor</th>

                            <th>Date</th>

                            <th>Time</th>

                            <th>Token</th>

                            <th>Status</th>

                            <th>Fee</th>

                            <th>Actions</th>

                        </tr>

                    </thead>

                    <tbody>

                        {
                            filteredAppointments.length === 0 ?

                                (

                                    <tr>

                                        <td
                                            colSpan="9"
                                            className="text-center"
                                        >

                                            No Appointments Found

                                        </td>

                                    </tr>

                                )

                                :

                                (

                                    filteredAppointments.map((appointment) => (

                                        <tr
                                            key={appointment.appointmentId}
                                        >

                                            <td>
                                                {appointment.appointmentNumber}
                                            </td>

                                            <td>
                                                {appointment.patientName}
                                            </td>

                                            <td>
                                                {appointment.doctorName}
                                            </td>

                                            <td>
                                                {appointment.appointmentDate}
                                            </td>

                                            <td>
                                                {appointment.appointmentTime}
                                            </td>

                                            <td>
                                                {appointment.tokenNumber}
                                            </td>

                                            <td>

                                                <span
                                                    className={
                                                        getBadge(
                                                            appointment.status
                                                        )
                                                    }
                                                >
                                                    {appointment.status}
                                                </span>

                                            </td>

                                            <td
                                                className="text-success fw-bold"
                                            >

                                                ₹ {appointment.consultationFee}

                                            </td>

                                            <td>

                                                <button
    className="btn btn-warning btn-sm me-2"
    onClick={() =>
        navigate(
            `/appointments/edit/${appointment.appointmentId}`
        )
    }
>
    Edit
</button>

<button
    className="btn btn-success btn-sm me-2"
    onClick={() =>
        navigate(
            `/receptionist/generate-opd-bill/${appointment.appointmentId}`,
            {
                state: {
                    appointment
                }
            }
        )
    }
>
    OPD Bill
</button>

<button
    className="btn btn-danger btn-sm"
    onClick={() =>
        handleCancel(
            appointment.appointmentId
        )
    }
>
    Cancel
</button>

                                            </td>

                                        </tr>

                                    ))

                                )

                        }

                    </tbody>

                </table>

            </div>

        </AdminLayout>

    );

}

export default AppointmentList;
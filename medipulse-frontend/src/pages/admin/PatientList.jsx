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
    getAllPatients,
    searchPatients,
    deletePatient
} from "../../services/patientService";

function PatientList() {

    const navigate = useNavigate();

    const [patients, setPatients] = useState([]);

    const [keyword, setKeyword] = useState("");

    useEffect(() => {

        loadPatients();

    }, []);

    const loadPatients = async () => {

        try {

            const data =
                await getAllPatients();

            setPatients(data);

        }
        catch (error) {

            console.error(error);

        }

    };

    const handleSearch = async (value) => {

        setKeyword(value);

        try {

            if (value.trim() === "") {

                loadPatients();

            }
            else {

                const data =
                    await searchPatients(value);

                setPatients(data);

            }

        }
        catch (error) {

            console.error(error);

        }

    };

    const handleDelete = async (id) => {

        const result =
            await Swal.fire({

                title: "Delete Patient?",

                text: "This action cannot be undone",

                icon: "warning",

                showCancelButton: true,

                confirmButtonColor: "#d33",

                confirmButtonText: "Yes, Delete"

            });

        if (!result.isConfirmed)
            return;

        try {

            await deletePatient(id);

            Swal.fire({

                icon: "success",

                title: "Deleted",

                timer: 1500,

                showConfirmButton: false

            });

            loadPatients();

        }
        catch (error) {

            console.error(error);

        }

    };

    const exportExcel = () => {

        const data =
            patients.map(patient => ({

                ID: patient.userId,

                PatientCode: patient.patientCode,

                Name: patient.fullName,

                Email: patient.email,

                Mobile: patient.mobile,

                DOB: patient.dateOfBirth,

                Gender: patient.gender,

                BloodGroup: patient.bloodGroup,

                EmergencyContact: patient.emergencyContact

            }));

        const worksheet =
            XLSX.utils.json_to_sheet(data);

        const workbook =
            XLSX.utils.book_new();

        XLSX.utils.book_append_sheet(
            workbook,
            worksheet,
            "Patients"
        );

        const buffer =
            XLSX.write(
                workbook,
                {
                    bookType: "xlsx",
                    type: "array"
                }
            );

        saveAs(

            new Blob(
                [buffer],
                {
                    type:
                        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                }
            ),

            "Patients_List.xlsx"

        );

    };

    const exportPDF = () => {

        const doc =
            new jsPDF();

        doc.text(
            "HMS - Patient Report",
            14,
            20
        );

        const rows =
            patients.map(patient => [

                patient.patientCode,

                patient.fullName,

                patient.email,

                patient.mobile,

                patient.gender,

                patient.bloodGroup,

                patient.dateOfBirth

            ]);

        autoTable(doc, {

            startY: 30,

            head: [[

                "Code",
                "Name",
                "Email",
                "Mobile",
                "Gender",
                "Blood",
                "DOB"

            ]],

            body: rows

        });

        doc.save(
            "Patients_Report.pdf"
        );

    };

    const role = localStorage.getItem("role");

    const Layout =
        role === "RECEPTIONIST"
            ? ReceptionistLayout
            : AdminLayout;

                return (

        <Layout>

            <div className="container-fluid">

                <div className="d-flex justify-content-between mb-4">

                    <h2>
                        Patients Management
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
                            onClick={() => navigate("/patients/add")}
                        >
                            + Add Patient
                        </button>

                    </div>

                </div>

                <input
                    className="form-control mb-3"
                    placeholder="Search patient..."
                    value={keyword}
                    onChange={(e) =>
                        handleSearch(e.target.value)
                    }
                />

                <table className="table table-bordered table-hover shadow">

                    <thead className="table-dark">

                        <tr>

                            <th>ID</th>
                            <th>Patient Code</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Mobile</th>
                            <th>DOB</th>
                            <th>Gender</th>
                            <th>Blood Group</th>
                            <th>Emergency</th>
                            <th>Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            patients.map(patient => (

                                <tr key={patient.userId}>

                                    <td>{patient.userId}</td>

                                    <td>{patient.patientCode}</td>

                                    <td>{patient.fullName}</td>

                                    <td>{patient.email}</td>

                                    <td>{patient.mobile}</td>

                                    <td>{patient.dateOfBirth}</td>

                                    <td>{patient.gender}</td>

                                    <td>{patient.bloodGroup}</td>

                                    <td>{patient.emergencyContact}</td>

                                    <td>

                                        <button
                                            className="btn btn-warning btn-sm me-2"
                                            onClick={() =>
                                                navigate(`/patients/edit/${patient.userId}`)
                                            }
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() =>
                                                handleDelete(patient.userId)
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

export default PatientList;
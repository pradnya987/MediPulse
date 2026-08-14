import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import AdminLayout from "../../layouts/AdminLayout";

import {
    getAllPrescriptions
} from "../../services/prescriptionService";

function PrescriptionList() {

    const navigate = useNavigate();

    const [prescriptions, setPrescriptions] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {

        loadPrescriptions();

    }, []);

    const loadPrescriptions = async () => {

        try {

            const data = await getAllPrescriptions();

            setPrescriptions(data);

        } catch (error) {

            console.error(error);

            Swal.fire(
                "Error",
                "Unable to load prescriptions.",
                "error"
            );

        }

    };

    const filteredPrescriptions = prescriptions.filter((prescription) =>

        prescription.patientName
            .toLowerCase()
            .includes(search.toLowerCase()) ||

        prescription.doctorName
            .toLowerCase()
            .includes(search.toLowerCase()) ||

        prescription.diagnosis
            .toLowerCase()
            .includes(search.toLowerCase())

    );

    return (

        <AdminLayout>

            <div className="container-fluid">

                <div className="d-flex justify-content-between align-items-center mb-4">

                    <h2>Prescription List</h2>

                </div>

                <div className="row mb-3">

                    <div className="col-md-4">

                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search..."
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                        />

                    </div>

                </div>

                <table className="table table-bordered table-hover shadow">

                    <thead className="table-dark">

                        <tr>

                            <th>ID</th>
                            <th>Patient</th>
                            <th>Doctor</th>
                            <th>Date</th>
                            <th>Diagnosis</th>
                            <th>Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {filteredPrescriptions.length > 0 ? (

                            filteredPrescriptions.map((prescription) => (

                                <tr key={prescription.prescriptionId}>

                                    <td>
                                        {prescription.prescriptionId}
                                    </td>

                                    <td>
                                        {prescription.patientName}
                                    </td>

                                    <td>
                                        {prescription.doctorName}
                                    </td>

                                    <td>
                                        {prescription.prescriptionDate}
                                    </td>

                                    <td>
                                        {prescription.diagnosis}
                                    </td>

                                    <td>

                                        <button
                                            className="btn btn-primary btn-sm"
                                            onClick={() =>
                                                navigate(
                                                    `/pharmacist/prescriptions/view/${prescription.prescriptionId}`
                                                )
                                            }
                                        >
                                            View
                                        </button>

                                    </td>

                                </tr>

                            ))

                        ) : (

                            <tr>

                                <td
                                    colSpan="6"
                                    className="text-center"
                                >
                                    No prescriptions found.
                                </td>

                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

        </AdminLayout>

    );

}

export default PrescriptionList;
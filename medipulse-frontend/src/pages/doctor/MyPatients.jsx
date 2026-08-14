import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import DoctorLayout from "../../components/DoctorLayout";
import { getPatientsByDoctor } from "../../services/patientService";

function MyPatients() {

    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadPatients();
    }, []);

    const loadPatients = async () => {

        try {

            const doctorId = localStorage.getItem("userId");

            const data = await getPatientsByDoctor(doctorId);

            setPatients(data);

        } catch (error) {

            console.error(error);

            alert("Unable to load patients.");

        } finally {

            setLoading(false);

        }

    };

    return (

        <DoctorLayout>

            <div className="container-fluid">

                <h2 className="mb-4">
                    My Patients
                </h2>

                <div className="card shadow">

                    <div className="card-body">

                        {
                            loading ?

                                <div className="text-center">
                                    Loading...
                                </div>

                                :

                                <table className="table table-hover table-bordered">

                                    <thead className="table-primary">

                                        <tr>

                                            <th>Patient Code</th>

                                            <th>Name</th>

                                            <th>Gender</th>

                                            <th>Mobile</th>

                                            <th>Blood Group</th>

                                            <th>Allergies</th>

                                            <th>Action</th>

                                        </tr>

                                    </thead>

                                    <tbody>

                                        {
                                            patients.length === 0 ?

                                                <tr>

                                                    <td
                                                        colSpan="7"
                                                        className="text-center"
                                                    >

                                                        No Patients Found

                                                    </td>

                                                </tr>

                                                :

                                                patients.map((patient) => (

                                                    <tr key={patient.userId}>

                                                        <td>
                                                            {patient.patientCode}
                                                        </td>

                                                        <td>
                                                            {patient.fullName}
                                                        </td>

                                                        <td>
                                                            {patient.gender}
                                                        </td>

                                                        <td>
                                                            {patient.mobile}
                                                        </td>

                                                        <td>
                                                            {patient.bloodGroup}
                                                        </td>

                                                        <td>
                                                            {
                                                                patient.allergies
                                                                    ? patient.allergies
                                                                    : "None"
                                                            }
                                                        </td>

                                                        <td>

                                                            <Link
                                                                to={`/doctor/patients/${patient.userId}`}
                                                                className="btn btn-sm btn-primary"
                                                            >
                                                                View
                                                            </Link>

                                                        </td>

                                                    </tr>

                                                ))

                                        }

                                    </tbody>

                                </table>

                        }

                    </div>

                </div>

            </div>

        </DoctorLayout>

    );

}

export default MyPatients;
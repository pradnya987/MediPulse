import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import DoctorLayout from "../../components/DoctorLayout";

import {
    getPrescriptionsByDoctor,
    deletePrescription
} from "../../services/prescriptionService";

function PrescriptionList() {

    const [prescriptions, setPrescriptions] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadPrescriptions();

    }, []);

    const loadPrescriptions = async () => {

        try {

            const doctorId =
                localStorage.getItem("userId");

            const data =
                await getPrescriptionsByDoctor(
                    doctorId
                );

            setPrescriptions(data);

        }

        catch (error) {

            console.error(error);

            alert(
                "Unable to load prescriptions."
            );

        }

        finally {

            setLoading(false);

        }

    };

    const handleDelete = async(id)=>{

        if(
            !window.confirm(
                "Delete this prescription?"
            )
        ){
            return;
        }

        try{

            await deletePrescription(id);

            loadPrescriptions();

        }
        catch(error){

            console.error(error);

            alert(
                "Unable to delete prescription."
            );

        }

    };

    return (

        <DoctorLayout>

            <div className="container-fluid">

                <div className="d-flex justify-content-between align-items-center mb-4">

                    <h2>

                        My Prescriptions

                    </h2>

                </div>

                <div className="card shadow">

                    <div className="card-body">

                        {

                            loading ?

                            <div className="text-center">

                                Loading...

                            </div>

                            :

                            <table className="table table-bordered table-hover">

                                <thead className="table-primary">

                                    <tr>

                                        <th>ID</th>

                                        <th>Patient</th>

                                        <th>Date</th>

                                        <th>Diagnosis</th>

                                        <th>Medicines</th>

                                        <th>Actions</th>

                                    </tr>

                                </thead>

                                <tbody>

                                    {

                                        prescriptions.length===0 ?

                                        <tr>

                                            <td
                                                colSpan="6"
                                                className="text-center"
                                            >

                                                No Prescriptions Found

                                            </td>

                                        </tr>

                                        :

                                        prescriptions.map((prescription)=>(

                                            <tr
                                                key={
                                                    prescription.prescriptionId
                                                }
                                            >

                                                <td>

                                                    {
                                                        prescription.prescriptionId
                                                    }

                                                </td>

                                                <td>

                                                    {
                                                        prescription.patientName
                                                    }

                                                </td>

                                                <td>

                                                    {
                                                        prescription.prescriptionDate
                                                    }

                                                </td>

                                                <td>

                                                    {
                                                        prescription.diagnosis
                                                    }

                                                </td>

                                                <td>

                                                    {
                                                        prescription.prescriptionItems.length
                                                    }

                                                </td>

                                                <td>

                                                    <Link
                                                        to={`/doctor/prescriptions/${prescription.prescriptionId}`}
                                                        className="btn btn-sm btn-info me-2"
                                                    >

                                                        View

                                                    </Link>

                                                    <button
                                                        className="btn btn-sm btn-danger"
                                                        onClick={()=>
                                                            handleDelete(
                                                                prescription.prescriptionId
                                                            )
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

                        }

                    </div>

                </div>

            </div>

        </DoctorLayout>

    );

}

export default PrescriptionList;
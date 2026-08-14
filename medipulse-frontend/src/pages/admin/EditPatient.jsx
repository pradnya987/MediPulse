import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import AdminLayout from "../../layouts/AdminLayout";
import PatientForm from "../../components/PatientForm";

import {
    getPatientById,
    updatePatient
} from "../../services/patientService";



function EditPatient(){


    const { id } = useParams();

    const navigate = useNavigate();


    const [patient,setPatient] = useState(null);



    useEffect(()=>{

        loadPatient();

    },[]);



    const loadPatient = async()=>{


        try{


            const data =
                await getPatientById(id);


            setPatient(data);


        }
        catch(error){

            console.error(error);

        }


    };


    const handleUpdate = async(data)=>{


        try{


            await updatePatient(
                id,
                data
            );


            alert(
                "Patient updated successfully."
            );


            navigate("/patients");


        }
        catch(error){


            console.error(error);



            alert(
                error.response?.data?.message
                ||
                "Failed to update patient."
            );


        }


    };


    if(!patient){

        return (

            <AdminLayout>

                <h4>
                    Loading...
                </h4>

            </AdminLayout>

        );

    }


    return (

        <AdminLayout>


            <PatientForm

                initialData={patient}

                onSave={handleUpdate}

                buttonText="Update Patient"

            />


        </AdminLayout>

    );


}


export default EditPatient;
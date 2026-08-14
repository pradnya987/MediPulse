import { useNavigate } from "react-router-dom";

import AdminLayout from "../../layouts/AdminLayout";
import PatientForm from "../../components/PatientForm";

import { registerPatient } from "../../services/patientService";


function AddPatient() {


    const navigate = useNavigate();



    const handleSave = async(patient)=>{


        try{


            await registerPatient(patient);



            alert(
                "Patient added successfully."
            );



            navigate("/patients");


        }
        catch(error){


            console.error(error);



            alert(

                error.response?.data?.message
                ||
                "Failed to add patient."

            );


        }


    };



    return (

        <AdminLayout>


            <PatientForm

                onSave={handleSave}

                buttonText="Save Patient"

            />


        </AdminLayout>

    );


}


export default AddPatient;
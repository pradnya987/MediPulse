import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import AdminLayout from "../../layouts/AdminLayout";

import ReceptionistForm from "../../components/ReceptionistForm";

import {
    createReceptionist
} from "../../services/receptionistService";



function AddReceptionist() {


    const navigate = useNavigate();





    const handleSave = async (receptionist) => {


        try {


            await createReceptionist(
                receptionist
            );



            await Swal.fire({

                icon: "success",

                title: "Success",

                text: "Receptionist added successfully.",

                timer: 1800,

                showConfirmButton: false,

            });



            navigate("/receptionists");


        }
        catch(error) {


            console.error(error);



            Swal.fire({

                icon: "error",

                title: "Error",

                text:
                    error.response?.data?.message ||
                    "Failed to add receptionist.",

            });


        }


    };







    return (

        <AdminLayout>


            <ReceptionistForm

                onSave={handleSave}

                buttonText="Save Receptionist"

            />


        </AdminLayout>

    );


}



export default AddReceptionist;
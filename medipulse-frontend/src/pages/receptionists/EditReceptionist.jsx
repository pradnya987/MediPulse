import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";

import AdminLayout from "../../layouts/AdminLayout";

import ReceptionistForm from "../../components/ReceptionistForm";

import {
    getReceptionistById,
    updateReceptionist
} from "../../services/receptionistService";



function EditReceptionist() {


    const { id } = useParams();

    const navigate = useNavigate();



    const [receptionist, setReceptionist] = useState(null);





    useEffect(() => {

        loadReceptionist();

    }, []);







    const loadReceptionist = async () => {


        try {


            const data =
                await getReceptionistById(id);



            setReceptionist(data);


        }
        catch(error) {


            console.error(error);



            Swal.fire({

                icon: "error",

                title: "Error",

                text: "Failed to load receptionist details.",

            });



            navigate("/receptionists");


        }


    };







    const handleUpdate = async (updatedReceptionist) => {


        try {


            await updateReceptionist(
                id,
                updatedReceptionist
            );



            await Swal.fire({

                icon: "success",

                title: "Success",

                text: "Receptionist updated successfully.",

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
                    "Failed to update receptionist.",

            });


        }


    };








    if (!receptionist) {


        return (

            <AdminLayout>


                <div className="text-center mt-5">


                    <div className="spinner-border text-primary"></div>


                </div>


            </AdminLayout>

        );


    }







    return (

        <AdminLayout>


            <ReceptionistForm

                initialData={receptionist}

                onSave={handleUpdate}

                buttonText="Update Receptionist"

            />


        </AdminLayout>

    );


}



export default EditReceptionist;
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import AdminLayout from "../../layouts/AdminLayout";
import PharmacistForm from "../../components/PharmacistForm";

import { createPharmacist } from "../../services/pharmacistService";

function AddPharmacist() {

    const navigate = useNavigate();

    const handleSave = async (pharmacist) => {

        try {

            await createPharmacist(pharmacist);

            await Swal.fire({
                icon: "success",
                title: "Success",
                text: "Pharmacist added successfully.",
                timer: 1800,
                showConfirmButton: false
            });

            navigate("/pharmacists");

        }
        catch (error) {

            console.error(error);

            Swal.fire({
                icon: "error",
                title: "Error",
                text:
                    error.response?.data?.message ||
                    "Failed to add pharmacist."
            });

        }

    };

    return (

        <AdminLayout>

            <PharmacistForm
                onSave={handleSave}
                buttonText="Save Pharmacist"
            />

        </AdminLayout>

    );

}

export default AddPharmacist;
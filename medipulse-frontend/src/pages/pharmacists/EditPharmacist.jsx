import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";

import AdminLayout from "../../layouts/AdminLayout";
import PharmacistForm from "../../components/PharmacistForm";

import {
    getPharmacistById,
    updatePharmacist
} from "../../services/pharmacistService";

function EditPharmacist() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [pharmacist, setPharmacist] = useState(null);

    useEffect(() => {
        loadPharmacist();
    }, []);

    const loadPharmacist = async () => {

        try {

            const data = await getPharmacistById(id);

            setPharmacist(data);

        }
        catch (error) {

            console.error(error);

            Swal.fire({
                icon: "error",
                title: "Error",
                text: "Failed to load pharmacist details."
            });

            navigate("/pharmacists");

        }

    };

    const handleUpdate = async (updatedPharmacist) => {

        try {

            await updatePharmacist(id, updatedPharmacist);

            await Swal.fire({
                icon: "success",
                title: "Success",
                text: "Pharmacist updated successfully.",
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
                    "Failed to update pharmacist."
            });

        }

    };

    if (!pharmacist) {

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

            <PharmacistForm
                initialData={pharmacist}
                onSave={handleUpdate}
                buttonText="Update Pharmacist"
            />

        </AdminLayout>

    );

}

export default EditPharmacist;
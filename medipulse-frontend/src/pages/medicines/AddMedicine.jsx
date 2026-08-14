import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import AdminLayout from "../../layouts/AdminLayout";
import MedicineForm from "../../components/MedicineForm";

import {
  createMedicine,
} from "../../services/medicineService";

function AddMedicine() {

  const navigate = useNavigate();

  const handleSave = async (medicine) => {

    try {

      await createMedicine(medicine);

      await Swal.fire({

        icon: "success",

        title: "Success",

        text: "Medicine added successfully.",

        timer: 1800,

        showConfirmButton: false,

      });

      navigate("/medicines");

    }
    catch (error) {

      console.error(error);

      Swal.fire({

        icon: "error",

        title: "Error",

        text:
          error.response?.data?.message ||
          "Failed to add medicine."

      });

    }

  };

  return (

    <AdminLayout>

      <MedicineForm

        onSave={handleSave}

        buttonText="Save Medicine"

      />

    </AdminLayout>

  );

}

export default AddMedicine;
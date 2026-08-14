import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";

import AdminLayout from "../../layouts/AdminLayout";
import MedicineForm from "../../components/MedicineForm";

import {
  getMedicineById,
  updateMedicine,
} from "../../services/medicineService";

function EditMedicine() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [medicine, setMedicine] = useState(null);

  useEffect(() => {

    loadMedicine();

  }, []);

  const loadMedicine = async () => {

    try {

      const data = await getMedicineById(id);

      setMedicine(data);

    }
    catch (error) {

      console.error(error);

      Swal.fire({

        icon: "error",

        title: "Error",

        text: "Failed to load medicine details.",

      });

      navigate("/medicines");

    }

  };

  const handleUpdate = async (updatedMedicine) => {

    try {

      await updateMedicine(id, updatedMedicine);

      await Swal.fire({

        icon: "success",

        title: "Success",

        text: "Medicine updated successfully.",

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
          "Failed to update medicine.",

      });

    }

  };

  if (!medicine) {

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

      <MedicineForm

        initialData={medicine}

        onSave={handleUpdate}

        buttonText="Update Medicine"

      />

    </AdminLayout>

  );

}

export default EditMedicine;
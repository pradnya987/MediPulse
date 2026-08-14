import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import AdminLayout from "../../layouts/AdminLayout";
import DoctorForm from "../../components/DoctorForm";
import { createDoctor } from "../../services/doctorService";

function AddDoctor() {

  const navigate = useNavigate();

  const handleSave = async (doctor) => {

    try {

      await createDoctor(doctor);

      await Swal.fire({
        icon: "success",
        title: "Success",
        text: "Doctor added successfully.",
        timer: 1800,
        showConfirmButton: false,
      });

      navigate("/doctors");

    } catch (error) {

      console.error(error);

      Swal.fire({
        icon: "error",
        title: "Error",
        text:
          error.response?.data?.message ||
          "Failed to add doctor.",
      });

    }

  };

  return (
    <AdminLayout>

      <DoctorForm
        onSave={handleSave}
        buttonText="Save Doctor"
      />

    </AdminLayout>
  );
}

export default AddDoctor;
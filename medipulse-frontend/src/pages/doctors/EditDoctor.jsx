import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";

import AdminLayout from "../../layouts/AdminLayout";
import DoctorForm from "../../components/DoctorForm";

import {
  getDoctorById,
  updateDoctor,
} from "../../services/doctorService";

function EditDoctor() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [doctor, setDoctor] = useState(null);

  useEffect(() => {
    loadDoctor();
  }, []);

  const loadDoctor = async () => {
    try {
      const data = await getDoctorById(id);

      setDoctor(data);
    } catch (error) {
      console.error(error);

      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to load doctor details.",
      });

      navigate("/doctors");
    }
  };

  const handleUpdate = async (updatedDoctor) => {
    try {
      await updateDoctor(id, updatedDoctor);

      await Swal.fire({
        icon: "success",
        title: "Success",
        text: "Doctor updated successfully.",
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
          "Failed to update doctor.",
      });
    }
  };

  if (!doctor) {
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
      <DoctorForm
        initialData={doctor}
        onSave={handleUpdate}
        buttonText="Update Doctor"
      />
    </AdminLayout>
  );
}

export default EditDoctor;
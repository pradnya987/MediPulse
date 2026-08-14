import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function DoctorForm({
  initialData,
  onSave,
  buttonText = "Save Doctor",
}) {
  const navigate = useNavigate();

  const [doctor, setDoctor] = useState({
    user: {
      fullName: "",
      email: "",
      password: "",
      mobile: "",
      address: "",
      role: "DOCTOR",
    },
    specialization: "",
    department: "",
    qualification: "",
    experience: "",
    consultationFee: "",
  });

  useEffect(() => {
    if (initialData) {
      setDoctor(initialData);
    }
  }, [initialData]);

  const handleUserChange = (e) => {
    const { name, value } = e.target;

    setDoctor((prev) => ({
      ...prev,
      user: {
        ...prev.user,
        [name]: value,
      },
    }));
  };

  const handleDoctorChange = (e) => {
    const { name, value } = e.target;

    setDoctor((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await onSave({
      ...doctor,
      experience: Number(doctor.experience),
      consultationFee: Number(doctor.consultationFee),
    });
  };

  return (
    <div className="card shadow">

      <div className="card-header">
        <h4>{buttonText}</h4>
      </div>

      <div className="card-body">

        <form onSubmit={handleSubmit}>

          <div className="row">

            <div className="col-md-6 mb-3">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                name="fullName"
                className="form-control"
                value={doctor.user.fullName}
                onChange={handleUserChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                name="email"
                className="form-control"
                value={doctor.user.email}
                onChange={handleUserChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">
                Password {initialData && "(Leave blank to keep existing)"}
              </label>

              <input
                type="password"
                name="password"
                className="form-control"
                value={doctor.user.password}
                onChange={handleUserChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Mobile</label>
              <input
                type="text"
                name="mobile"
                className="form-control"
                value={doctor.user.mobile}
                onChange={handleUserChange}
                required
              />
            </div>

            <div className="col-md-12 mb-3">
              <label className="form-label">Address</label>

              <textarea
                name="address"
                className="form-control"
                rows="2"
                value={doctor.user.address}
                onChange={handleUserChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Department</label>

              <input
                type="text"
                name="department"
                className="form-control"
                value={doctor.department}
                onChange={handleDoctorChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Specialization</label>

              <input
                type="text"
                name="specialization"
                className="form-control"
                value={doctor.specialization}
                onChange={handleDoctorChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Qualification</label>

              <input
                type="text"
                name="qualification"
                className="form-control"
                value={doctor.qualification}
                onChange={handleDoctorChange}
                required
              />
            </div>

            <div className="col-md-3 mb-3">
              <label className="form-label">Experience</label>

              <input
                type="number"
                name="experience"
                className="form-control"
                value={doctor.experience}
                onChange={handleDoctorChange}
                required
              />
            </div>

            <div className="col-md-3 mb-3">
              <label className="form-label">Consultation Fee</label>

              <input
                type="number"
                name="consultationFee"
                className="form-control"
                value={doctor.consultationFee}
                onChange={handleDoctorChange}
                required
              />
            </div>

          </div>

          <button
            type="submit"
            className="btn btn-success me-2"
          >
            {buttonText}
          </button>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate("/doctors")}
          >
            Cancel
          </button>

        </form>

      </div>

    </div>
  );
}

export default DoctorForm;
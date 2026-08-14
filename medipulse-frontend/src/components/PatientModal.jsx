import { Modal } from "react-bootstrap";
import Swal from "sweetalert2";

import PatientForm from "./PatientForm";
import { registerPatient } from "../services/patientService";

function PatientModal({
    show,
    onClose,
    refreshPatients
}) {

    const savePatient = async (patient) => {

        try {

            const savedPatient = await registerPatient(patient);

            Swal.fire({
                icon: "success",
                title: "Patient Registered",
                text: "Patient added successfully",
                timer: 1500,
                showConfirmButton: false
            });

            if (refreshPatients) {
                refreshPatients(savedPatient);
            }

            onClose();

        } catch (error) {

            console.error(error);

            Swal.fire(
                "Error",
                error.response?.data?.message ||
                "Unable to register patient",
                "error"
            );

        }

    };

    return (

        <Modal
            show={show}
            onHide={onClose}
            size="xl"
            backdrop="static"
            centered
        >

            <Modal.Header closeButton>

                <Modal.Title>
                    Register New Patient
                </Modal.Title>

            </Modal.Header>

            <Modal.Body>

                <PatientForm
                    onSave={savePatient}
                    buttonText="Register Patient"
                    onCancel={onClose}
                />

            </Modal.Body>

        </Modal>

    );

}

export default PatientModal;
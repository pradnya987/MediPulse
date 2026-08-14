import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/auth/Login";
import Home from "./pages/Home";

// ================= DASHBOARDS =================

import Dashboard from "./pages/admin/Dashboard";
import DoctorDashboard from "./pages/doctor/DoctorDashboard";
import ReceptionistDashboard from "./pages/receptionist/ReceptionistDashboard";
import ReceptionistProfile from "./pages/receptionist/Profile";

// ================= DOCTOR MODULE =================

import MyAppointments from "./pages/doctor/MyAppointments";
import MyPatients from "./pages/doctor/MyPatients";
import PatientDetails from "./pages/doctor/PatientDetails";
import PrescriptionList from "./pages/doctor/PrescriptionList";
import WritePrescription from "./pages/doctor/WritePrescription";
import ViewPrescription from "./pages/doctor/ViewPrescription";
import DoctorProfile from "./pages/doctor/Profile";

// ================= PATIENT MODULE =================

import PatientDashboard from "./pages/patient/PatientDashboard";
import PatientAppointments from "./pages/patient/MyAppointments";
import PatientPrescriptions from "./pages/patient/MyPrescriptions";
import PatientViewPrescription from "./pages/patient/ViewPrescription";
import PatientProfile from "./pages/patient/Profile";

// ================= DOCTORS =================

import DoctorList from "./pages/doctors/DoctorList";
import AddDoctor from "./pages/doctors/AddDoctor";
import EditDoctor from "./pages/doctors/EditDoctor";

// ================= PATIENTS =================

import PatientList from "./pages/admin/PatientList";
import AddPatient from "./pages/admin/AddPatient";
import EditPatient from "./pages/admin/EditPatient";
import AdminProfile from "./pages/admin/Profile";

// ================= RECEPTIONISTS =================

import ReceptionistList from "./pages/receptionists/ReceptionistList";
import AddReceptionist from "./pages/receptionists/AddReceptionist";
import EditReceptionist from "./pages/receptionists/EditReceptionist";



// ================= PHARMACISTS =================

import PharmacistList from "./pages/pharmacists/PharmacistList";
import AddPharmacist from "./pages/pharmacists/AddPharmacist";
import EditPharmacist from "./pages/pharmacists/EditPharmacist";
import PharmacistDashboard from "./pages/pharmacist/PharmacistDashboard";
import PharmacistPrescriptionList from "./pages/pharmacist/PrescriptionList";
import PharmacistViewPrescription from "./pages/pharmacist/ViewPrescription";
import GenerateBill from "./pages/pharmacist/GenerateBill";
import PharmacistProfile from "./pages/pharmacist/Profile";
import Medicines from "./pages/pharmacist/Medicines";
import Bills from "./pages/pharmacist/Bills";
import BillHistory from "./pages/pharmacist/BillHistory";


// ================= MEDICINES =================

import MedicineList from "./pages/medicines/MedicineList";
import AddMedicine from "./pages/medicines/AddMedicine";
import EditMedicine from "./pages/medicines/EditMedicine";

// ================= APPOINTMENTS =================

import AppointmentList from "./pages/appointments/AppointmentList";
import AddAppointment from "./pages/appointments/AddAppointment";
import EditAppointment from "./pages/appointments/EditAppointment";

// ================= BILLS =================

import BillList from "./pages/bills/BillList";
import AddBill from "./pages/bills/AddBill";
import BillDetails from "./pages/bills/BillDetails";

// ================= SECURITY =================

import ProtectedRoute from "./components/ProtectedRoute";

import OpdBillList from "./pages/opdBills/OpdBillList";
import OpdBillDetails from "./pages/opdBills/OpdBillDetails";
import GenerateOpdBill from "./pages/receptionist/GenerateOpdBill";

//======================Report Admin===========================
import Reports from "./pages/admin/Reports";
//====================Forget Password==========================
import ForgotPassword from "./pages/auth/ForgotPassword";

function App() {

    return (

        <BrowserRouter>

            <Routes>

                {/* ================= LOGIN ================= */}

                  <Route
    path="/"
    element={<Home />}
/>

<Route
    path="/login"
    element={<Login />}
/>

<Route
  path="/forgot-password"
  element={<ForgotPassword />}
/>

                                {/* ================= ADMIN ================= */}

                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute allowedRoles={["ADMIN"]}>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/profile"
                    element={
                       <ProtectedRoute allowedRoles={["ADMIN"]}>
                          <AdminProfile />
                      </ProtectedRoute>
                     }
                />

                <Route
    path="/admin/reports"
    element={
        <ProtectedRoute allowedRoles={["ADMIN"]}>
            <Reports />
        </ProtectedRoute>
    }
/>

                {/* ================= DOCTOR ================= */}

                <Route
                    path="/doctor"
                    element={
                        <ProtectedRoute allowedRoles={["DOCTOR"]}>
                            <DoctorDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/doctor/appointments"
                    element={
                        <ProtectedRoute allowedRoles={["DOCTOR"]}>
                            <MyAppointments />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/doctor/patients"
                    element={
                        <ProtectedRoute allowedRoles={["DOCTOR"]}>
                            <MyPatients />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/doctor/patients/:id"
                    element={
                        <ProtectedRoute allowedRoles={["DOCTOR"]}>
                            <PatientDetails />
                        </ProtectedRoute>
                    }
                />

                {/* ================= PRESCRIPTIONS ================= */}

                <Route
                    path="/doctor/prescriptions"
                    element={
                        <ProtectedRoute allowedRoles={["DOCTOR"]}>
                            <PrescriptionList />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/doctor/prescriptions/write/:appointmentId"
                    element={
                        <ProtectedRoute allowedRoles={["DOCTOR"]}>
                            <WritePrescription />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/doctor/prescriptions/:id"
                    element={
                        <ProtectedRoute allowedRoles={["DOCTOR"]}>
                            <ViewPrescription />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/doctor/prescriptions/edit/:id"
                    element={
                        <ProtectedRoute allowedRoles={["DOCTOR"]}>
                            <WritePrescription />
                        </ProtectedRoute>
                    }
                />

                <Route
    path="/doctor/profile"
    element={
        <ProtectedRoute allowedRoles={["DOCTOR"]}>
            <DoctorProfile />
        </ProtectedRoute>
    }
/>

                {/* ================= PATIENT ================= */}

                <Route
                    path="/patient"
                    element={
                        <ProtectedRoute allowedRoles={["PATIENT"]}>
                            <PatientDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/patient/appointments"
                    element={
                        <ProtectedRoute allowedRoles={["PATIENT"]}>
                            <PatientAppointments />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/patient/prescriptions"
                    element={
                        <ProtectedRoute allowedRoles={["PATIENT"]}>
                            <PatientPrescriptions />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/patient/prescriptions/:id"
                    element={
                        <ProtectedRoute allowedRoles={["PATIENT"]}>
                            <PatientViewPrescription />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/patient/profile"
                    element={
                        <ProtectedRoute allowedRoles={["PATIENT"]}>
                            <PatientProfile />
                        </ProtectedRoute>
                    }
                />

                                {/* ================= RECEPTIONIST ================= */}

                <Route
                    path="/receptionist"
                    element={
                        <ProtectedRoute allowedRoles={["RECEPTIONIST"]}>
                            <ReceptionistDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
    path="/receptionist/profile"
    element={
        <ProtectedRoute allowedRoles={["RECEPTIONIST"]}>
            <ReceptionistProfile />
        </ProtectedRoute>
    }
/>

<Route
    path="/receptionist/generate-opd-bill/:appointmentId"
    element={
        <ProtectedRoute allowedRoles={["ADMIN", "RECEPTIONIST"]}>
            <GenerateOpdBill />
        </ProtectedRoute>
    }
/>



                {/* ================= DOCTORS ================= */}

                <Route
                    path="/doctors"
                    element={
                        <ProtectedRoute allowedRoles={["ADMIN"]}>
                            <DoctorList />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/doctors/add"
                    element={
                        <ProtectedRoute allowedRoles={["ADMIN"]}>
                            <AddDoctor />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/doctors/edit/:id"
                    element={
                        <ProtectedRoute allowedRoles={["ADMIN"]}>
                            <EditDoctor />
                        </ProtectedRoute>
                    }
                />

                {/* ================= PATIENTS ================= */}

                <Route
                    path="/patients"
                    element={
                        <ProtectedRoute allowedRoles={["ADMIN", "RECEPTIONIST"]}>
                            <PatientList />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/patients/add"
                    element={
                        <ProtectedRoute allowedRoles={["ADMIN", "RECEPTIONIST"]}>
                            <AddPatient />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/patients/edit/:id"
                    element={
                        <ProtectedRoute allowedRoles={["ADMIN", "RECEPTIONIST"]}>
                            <EditPatient />
                        </ProtectedRoute>
                    }
                />

                {/* ================= RECEPTIONISTS ================= */}

                <Route
                    path="/receptionists"
                    element={
                        <ProtectedRoute allowedRoles={["ADMIN"]}>
                            <ReceptionistList />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/receptionists/add"
                    element={
                        <ProtectedRoute allowedRoles={["ADMIN"]}>
                            <AddReceptionist />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/receptionists/edit/:id"
                    element={
                        <ProtectedRoute allowedRoles={["ADMIN"]}>
                            <EditReceptionist />
                        </ProtectedRoute>
                    }
                />

                                {/* ================= PHARMACISTS ================= */}

                <Route
                   path="/pharmacist"
                   element={
                       <ProtectedRoute allowedRoles={["PHARMACIST"]}>
            <PharmacistDashboard />
        </ProtectedRoute>
    }
/>

{/* ================= PHARMACISTS ================= */}

<Route
    path="/pharmacists"
    element={
        <ProtectedRoute allowedRoles={["ADMIN"]}>
            <PharmacistList />
        </ProtectedRoute>
    }
/>

<Route
    path="/pharmacists/add"
    element={
        <ProtectedRoute allowedRoles={["ADMIN"]}>
            <AddPharmacist />
        </ProtectedRoute>
    }
/>

<Route
    path="/pharmacists/edit/:id"
    element={
        <ProtectedRoute allowedRoles={["ADMIN"]}>
            <EditPharmacist />
        </ProtectedRoute>
    }
/>


{/* ================= PHARMACIST ================= */}

<Route
    path="/pharmacist"
    element={
        <ProtectedRoute allowedRoles={["PHARMACIST"]}>
            <PharmacistDashboard />
        </ProtectedRoute>
    }
/>

<Route
    path="/pharmacist/prescriptions"
    element={
        <ProtectedRoute allowedRoles={["PHARMACIST"]}>
            <PharmacistPrescriptionList />
        </ProtectedRoute>
    }
/>

<Route
    path="/pharmacist/prescriptions/view/:id"
    element={
        <ProtectedRoute allowedRoles={["PHARMACIST"]}>
            <PharmacistViewPrescription />
        </ProtectedRoute>
    }
/>

<Route
    path="/pharmacist/generate-bill/:prescriptionId"
    element={
        <ProtectedRoute allowedRoles={["PHARMACIST"]}>
            <GenerateBill />
        </ProtectedRoute>
    }
/>

<Route
    path="/pharmacist/profile"
    element={
        <ProtectedRoute allowedRoles={["PHARMACIST"]}>
            <PharmacistProfile />
        </ProtectedRoute>
    }
/>

<Route
    path="/pharmacist/medicines"
    element={
        <ProtectedRoute allowedRoles={["PHARMACIST"]}>
            <Medicines />
        </ProtectedRoute>
    }
/>

<Route
    path="/pharmacist/bills"
    element={
        <ProtectedRoute allowedRoles={["PHARMACIST"]}>
            <Bills />
        </ProtectedRoute>
    }
/>

<Route
    path="/pharmacist/bills/:id"
    element={
        <ProtectedRoute allowedRoles={["PHARMACIST"]}>
            <BillDetails />
        </ProtectedRoute>
    }
/>

                <Route
                    path="/pharmacists/add"
                    element={
                        <ProtectedRoute allowedRoles={["ADMIN"]}>
                            <AddPharmacist />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/pharmacists/edit/:id"
                    element={
                        <ProtectedRoute allowedRoles={["ADMIN"]}>
                            <EditPharmacist />
                        </ProtectedRoute>
                    }
                />

                

                <Route
                    path="/pharmacist/prescriptions"
                    element={
                        <ProtectedRoute allowedRoles={["PHARMACIST"]}>
                            <PharmacistPrescriptionList />
                        </ProtectedRoute>
                        }
                />

<Route
    path="/pharmacist/prescriptions/view/:id"
    element={
        <ProtectedRoute allowedRoles={["PHARMACIST"]}>
            <PharmacistViewPrescription />
        </ProtectedRoute>
    }
/>

<Route
    path="/pharmacist/generate-bill/:prescriptionId"
    element={
        <ProtectedRoute allowedRoles={["PHARMACIST"]}>
            <GenerateBill />
        </ProtectedRoute>
    }
/>

<Route
    path="/pharmacist/profile"
    element={
        <ProtectedRoute allowedRoles={["PHARMACIST"]}>
            <PharmacistProfile />
        </ProtectedRoute>
    }
/>

<Route
    path="/pharmacist/medicines"
    element={<Medicines />}
/>


<Route
    path="/pharmacist/bills"
    element={
        <ProtectedRoute allowedRoles={["PHARMACIST"]}>
            <Bills />
        </ProtectedRoute>
    }
/>


<Route
    path="/pharmacist/bills/:id"
    element={
        <ProtectedRoute allowedRoles={["PHARMACIST"]}>
            <BillDetails />
        </ProtectedRoute>
    }
/>







                {/* ================= MEDICINES ================= */}

                <Route
                    path="/medicines"
                    element={
                        <ProtectedRoute allowedRoles={["ADMIN"]}>
                            <MedicineList />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/medicines/add"
                    element={
                        <ProtectedRoute allowedRoles={["ADMIN"]}>
                            <AddMedicine />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/medicines/edit/:id"
                    element={
                        <ProtectedRoute allowedRoles={["ADMIN"]}>
                            <EditMedicine />
                        </ProtectedRoute>
                    }
                />

                {/* ================= APPOINTMENTS ================= */}

                <Route
                    path="/appointments"
                    element={
                        <ProtectedRoute allowedRoles={["ADMIN", "RECEPTIONIST"]}>
                            <AppointmentList />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/appointments/add"
                    element={
                        <ProtectedRoute allowedRoles={["ADMIN", "RECEPTIONIST"]}>
                            <AddAppointment />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/appointments/edit/:id"
                    element={
                        <ProtectedRoute allowedRoles={["ADMIN", "RECEPTIONIST"]}>
                            <EditAppointment />
                        </ProtectedRoute>
                    }
                />

                {/* ================= BILLS ================= */}

                <Route
                    path="/bills"
                    element={
                        <ProtectedRoute allowedRoles={["ADMIN", "RECEPTIONIST"]}>
                            <BillList />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/bills/add"
                    element={
                        <ProtectedRoute allowedRoles={["ADMIN", "RECEPTIONIST"]}>
                            <AddBill />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/bills/:id"
                    element={
                        <ProtectedRoute allowedRoles={["ADMIN", "RECEPTIONIST"]}>
                            <BillDetails />
                        </ProtectedRoute>
                    }
                />


                    {/* ================= OPD BILLS ================= */}

{/* ================= OPD BILLS ================= */}

<Route
    path="/opd-bills"
    element={
        <ProtectedRoute allowedRoles={["ADMIN", "RECEPTIONIST"]}>
            <OpdBillList />
        </ProtectedRoute>
    }
/>

<Route
    path="/opd-bills/:id"
    element={
        <ProtectedRoute allowedRoles={["ADMIN", "RECEPTIONIST"]}>
            <OpdBillDetails />
        </ProtectedRoute>
    }
/>




                            </Routes>

        </BrowserRouter>

    );

}

export default App;
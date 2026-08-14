import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/auth/Login";

import Dashboard from "../pages/admin/Dashboard";

import DoctorList from "../pages/doctors/DoctorList";
import AddDoctor from "../pages/doctors/AddDoctor";
import EditDoctor from "../pages/doctors/EditDoctor";


import ReceptionistList from "../pages/receptionists/ReceptionistList";
import AddReceptionist from "../pages/receptionists/AddReceptionist";
import EditReceptionist from "../pages/receptionists/EditReceptionist";


import ProtectedRoute from "../components/ProtectedRoute";



function AppRoutes() {


    return (


        <BrowserRouter>


            <Routes>



                <Route
                    path="/"
                    element={<Login />}
                />





                <Route

                    path="/admin"

                    element={

                        <ProtectedRoute allowedRoles={["ADMIN"]}>

                            <Dashboard />

                        </ProtectedRoute>

                    }

                />







                {/* Doctor Routes */}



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









                {/* Receptionist Routes */}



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





            </Routes>


        </BrowserRouter>


    );


}


export default AppRoutes;
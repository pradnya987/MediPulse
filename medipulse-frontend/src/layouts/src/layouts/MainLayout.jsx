import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import ReceptionistSidebar from "../components/ReceptionistSidebar";

function MainLayout({ children }) {

    const role = localStorage.getItem("role");

    return (

        <>

            <Navbar />

            <div className="d-flex">

                {role === "ADMIN" && <Sidebar />}

                {role === "RECEPTIONIST" && <ReceptionistSidebar />}

                <div className="container-fluid p-4">

                    {children}

                </div>

            </div>

        </>

    );

}

export default MainLayout;
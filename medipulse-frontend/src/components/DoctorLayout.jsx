import DoctorNavbar from "./DoctorNavbar";
import DoctorSidebar from "./DoctorSidebar";

function DoctorLayout({ children }) {

    return (

        <div className="d-flex">

            {/* Sidebar */}

            <DoctorSidebar />

            {/* Main Content */}

            <div
                className="flex-grow-1"
                style={{
                    backgroundColor: "#f8f9fa",
                    minHeight: "100vh"
                }}
            >

                {/* Navbar */}

                <DoctorNavbar />

                {/* Page Content */}

                <div className="p-4">

                    {children}

                </div>

            </div>

        </div>

    );

}

export default DoctorLayout;
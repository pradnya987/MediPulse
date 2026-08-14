import PatientNavbar from "./PatientNavbar";
import PatientSidebar from "./PatientSidebar";

function PatientLayout({ children }) {

    return (

        <div className="d-flex">

            {/* Sidebar */}

            <PatientSidebar />

            {/* Main Content */}

            <div
                className="flex-grow-1"
                style={{
                    backgroundColor: "#f8f9fa",
                    minHeight: "100vh"
                }}
            >

                {/* Navbar */}

                <PatientNavbar />

                {/* Page Content */}

                <div className="p-4">

                    {children}

                </div>

            </div>

        </div>

    );

}

export default PatientLayout;
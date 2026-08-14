import Navbar from "../components/Navbar";
import ReceptionistSidebar from "../components/ReceptionistSidebar";

function ReceptionistLayout({ children }) {
  return (
    <>
      <Navbar />

      <div className="d-flex">
        <ReceptionistSidebar />

        <div className="container-fluid p-4">
          {children}
        </div>
      </div>
    </>
  );
}

export default ReceptionistLayout;
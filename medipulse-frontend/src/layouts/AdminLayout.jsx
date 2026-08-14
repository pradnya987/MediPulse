import Navbar from "../components/Navbar";
import AppSidebar from "../components/AppSidebar";

function AdminLayout({ children }) {
  return (
    <>
      <Navbar />

      <div className="d-flex">
        <AppSidebar />

        <div className="container-fluid p-4">
          {children}
        </div>
      </div>
    </>
  );
}

export default AdminLayout;
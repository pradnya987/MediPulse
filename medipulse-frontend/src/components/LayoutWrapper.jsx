import AdminLayout from "../layouts/AdminLayout";
import ReceptionistLayout from "../layouts/ReceptionistLayout";

function LayoutWrapper({ children }) {
  const role = localStorage.getItem("role");

  if (role === "RECEPTIONIST") {
    return (
      <ReceptionistLayout>
        {children}
      </ReceptionistLayout>
    );
  }

  return (
    <AdminLayout>
      {children}
    </AdminLayout>
  );
}

export default LayoutWrapper;

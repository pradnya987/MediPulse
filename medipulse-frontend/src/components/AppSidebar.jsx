import Sidebar from "./Sidebar";
import ReceptionistSidebar from "./ReceptionistSidebar";
import PharmacistSidebar from "./PharmacistSidebar";

function AppSidebar() {

  const role = localStorage.getItem("role");

  if (role === "ADMIN") {
    return <Sidebar />;
  }

  if (role === "RECEPTIONIST") {
    return <ReceptionistSidebar />;
  }

  if (role === "PHARMACIST") {
    return <PharmacistSidebar />;
  }

  return null;
}

export default AppSidebar;
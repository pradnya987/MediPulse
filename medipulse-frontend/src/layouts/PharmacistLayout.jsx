import Navbar from "../components/Navbar";
import PharmacistSidebar from "../components/PharmacistSidebar";

function PharmacistLayout({ children }) {

    return (

        <>
            <Navbar />

            <div className="d-flex">

                <PharmacistSidebar />

                <div
                    className="flex-grow-1 p-4"
                    style={{
                        marginTop: "70px"
                        }}
                >
                    {children}
                </div>

            </div>

        </>

    );

}

export default PharmacistLayout;
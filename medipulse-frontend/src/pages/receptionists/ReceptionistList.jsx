import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

import AdminLayout from "../../layouts/AdminLayout";

import {
    getAllReceptionists,
    deleteReceptionist
} from "../../services/receptionistService";



function ReceptionistList() {


    const navigate = useNavigate();



    const [receptionists, setReceptionists] = useState([]);



    const [keyword, setKeyword] = useState("");





    useEffect(() => {

        loadReceptionists();

    }, []);







    const loadReceptionists = async () => {


        try {


            const data =
                await getAllReceptionists();



            setReceptionists(data);


        }
        catch(error) {


            console.error(error);



            Swal.fire({

                icon:"error",

                title:"Error",

                text:"Failed to load receptionists"

            });


        }


    };







    const filteredReceptionists =
        receptionists.filter((receptionist)=>{


            const name =
                receptionist.user.fullName
                .toLowerCase();



            const email =
                receptionist.user.email
                .toLowerCase();



            return (
                name.includes(
                    keyword.toLowerCase()
                )
                ||
                email.includes(
                    keyword.toLowerCase()
                )
            );


        });









    const exportExcel = () => {


        const data =
            filteredReceptionists.map(
                (receptionist)=>({

                    ID:
                    receptionist.userId,


                    Name:
                    receptionist.user.fullName,


                    Email:
                    receptionist.user.email,


                    Mobile:
                    receptionist.user.mobile,


                    Shift:
                    receptionist.shift,


                    Counter:
                    receptionist.counterNumber

                })
            );



        const worksheet =
            XLSX.utils.json_to_sheet(data);



        const workbook =
            XLSX.utils.book_new();



        XLSX.utils.book_append_sheet(
            workbook,
            worksheet,
            "Receptionists"
        );



        const buffer =
            XLSX.write(
                workbook,
                {
                    bookType:"xlsx",
                    type:"array"
                }
            );



        const file =
            new Blob(
                [buffer],
                {
                    type:
                    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                }
            );



        saveAs(
            file,
            "Receptionists_List.xlsx"
        );


    };









    const exportPDF = () => {


        const doc =
            new jsPDF();



        doc.setFontSize(18);



        doc.text(
            "HMS - Receptionist Report",
            14,
            20
        );



        const rows =
            filteredReceptionists.map(
                (receptionist)=>[

                    receptionist.userId,

                    receptionist.user.fullName,

                    receptionist.user.email,

                    receptionist.user.mobile,

                    receptionist.shift,

                    receptionist.counterNumber

                ]
            );



        autoTable(doc,{

            startY:30,

            head:[[

                "ID",

                "Name",

                "Email",

                "Mobile",

                "Shift",

                "Counter"

            ]],


            body:rows

        });



        doc.save(
            "Receptionists_Report.pdf"
        );


    };









    const handleDelete = async(id)=>{


        const result =
            await Swal.fire({

                title:"Delete Receptionist?",

                text:"This action cannot be undone.",

                icon:"warning",

                showCancelButton:true,

                confirmButtonText:"Yes, Delete",

                confirmButtonColor:"#d33"

            });





        if(!result.isConfirmed)
            return;





        try{


            await deleteReceptionist(id);



            Swal.fire({

                icon:"success",

                title:"Deleted",

                text:"Receptionist deleted successfully",

                timer:1500,

                showConfirmButton:false

            });



            loadReceptionists();


        }
        catch(error){


            console.error(error);


        }


    };









    return (


        <AdminLayout>


            <div className="container-fluid">





                <div className="d-flex justify-content-between mb-4">


                    <h2>

                        Receptionists Management

                    </h2>




                    <div>


                        <button

                            className="btn btn-success me-2"

                            onClick={exportExcel}

                        >

                            📥 Excel

                        </button>




                        <button

                            className="btn btn-danger me-2"

                            onClick={exportPDF}

                        >

                            📄 PDF

                        </button>




                        <button

                            className="btn btn-primary"

                            onClick={()=>navigate(
                                "/receptionists/add"
                            )}

                        >

                            + Add Receptionist

                        </button>



                    </div>


                </div>







                <input


                    className="form-control mb-3"


                    placeholder="Search receptionist..."


                    value={keyword}


                    onChange={(e)=>
                        setKeyword(
                            e.target.value
                        )
                    }


                />







                <table className="table table-bordered table-hover shadow">


                    <thead className="table-dark">


                        <tr>

                            <th>ID</th>

                            <th>Name</th>

                            <th>Email</th>

                            <th>Mobile</th>

                            <th>Shift</th>

                            <th>Counter</th>

                            <th>Action</th>


                        </tr>


                    </thead>





                    <tbody>



                    {
                        filteredReceptionists.map(
                            (receptionist)=>(


                            <tr
                                key={
                                    receptionist.userId
                                }
                            >



                                <td>

                                    {
                                        receptionist.userId
                                    }

                                </td>




                                <td>

                                    {
                                        receptionist.user.fullName
                                    }

                                </td>




                                <td>

                                    {
                                        receptionist.user.email
                                    }

                                </td>




                                <td>

                                    {
                                        receptionist.user.mobile
                                    }

                                </td>




                                <td>

                                    {
                                        receptionist.shift
                                    }

                                </td>




                                <td>

                                    {
                                        receptionist.counterNumber
                                    }

                                </td>




                                <td>



                                    <button

                                        className="btn btn-warning btn-sm me-2"

                                        onClick={()=>navigate(
                                            `/receptionists/edit/${receptionist.userId}`
                                        )}

                                    >

                                        Edit

                                    </button>





                                    <button

                                        className="btn btn-danger btn-sm"

                                        onClick={()=>
                                            handleDelete(
                                                receptionist.userId
                                            )
                                        }

                                    >

                                        Delete

                                    </button>



                                </td>



                            </tr>


                            )
                        )
                    }



                    </tbody>



                </table>



            </div>



        </AdminLayout>


    );


}



export default ReceptionistList;
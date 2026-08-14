import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

import AdminLayout from "../../layouts/AdminLayout";

import {
  getAllDoctors,
  deleteDoctor,
  searchDoctors,
} from "../../services/doctorService";


function DoctorList() {

  const navigate = useNavigate();

  const [doctors, setDoctors] = useState([]);

  const [keyword, setKeyword] = useState("");

  const [page, setPage] = useState(0);

  const [totalPages, setTotalPages] = useState(0);

  const [sortBy, setSortBy] = useState("");

  const size = 5;



  useEffect(() => {
    loadDoctors();
  }, [page]);



  const loadDoctors = async () => {

    try {

      const data =
        await getAllDoctors(page, size);

      setDoctors(data.content);

      setTotalPages(data.totalPages);

    } catch(error) {

      console.error(error);

      Swal.fire(
        "Error",
        "Failed to load doctors",
        "error"
      );

    }

  };



  const handleSearch = async(value)=>{

    setKeyword(value);

    setPage(0);


    try {

      if(value.trim()===""){

        const data =
          await getAllDoctors(0,size);

        setDoctors(data.content);

        setTotalPages(data.totalPages);

      }
      else{

        const data =
          await searchDoctors(
            value,
            0,
            size
          );

        setDoctors(data.content);

        setTotalPages(data.totalPages);

      }

    }
    catch(error){

      console.error(error);

    }

  };




  const changePage = async(newPage)=>{

    try {

      let data;


      if(keyword.trim()!==""){

        data =
          await searchDoctors(
            keyword,
            newPage,
            size
          );

      }
      else{

        data =
          await getAllDoctors(
            newPage,
            size
          );

      }


      setDoctors(data.content);

      setPage(data.number);

      setTotalPages(data.totalPages);


    }
    catch(error){

      console.error(error);

    }

  };





  const handleSort=(value)=>{

    setSortBy(value);


    let sorted=[...doctors];


    if(value==="nameAsc"){

      sorted.sort((a,b)=>
        a.user.fullName.localeCompare(
          b.user.fullName
        )
      );

    }


    if(value==="nameDesc"){

      sorted.sort((a,b)=>
        b.user.fullName.localeCompare(
          a.user.fullName
        )
      );

    }


    if(value==="feeLow"){

      sorted.sort((a,b)=>
        a.consultationFee -
        b.consultationFee
      );

    }


    if(value==="feeHigh"){

      sorted.sort((a,b)=>
        b.consultationFee -
        a.consultationFee
      );

    }


    if(value==="experience"){

      sorted.sort((a,b)=>
        b.experience -
        a.experience
      );

    }


    setDoctors(sorted);

  };





  const exportExcel=()=>{


    const data =
      doctors.map((doctor)=>({

        ID:doctor.userId,

        Name:doctor.user.fullName,

        Email:doctor.user.email,

        Mobile:doctor.user.mobile,

        Department:doctor.department,

        Specialization:doctor.specialization,

        Qualification:doctor.qualification,

        Experience:
          doctor.experience+" Years",

        Fee:
          "₹ "+doctor.consultationFee

      }));


    const worksheet =
      XLSX.utils.json_to_sheet(data);


    const workbook =
      XLSX.utils.book_new();


    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Doctors"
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
      "Doctors_List.xlsx"
    );

  };







  const exportPDF=()=>{


    const doc =
      new jsPDF();


    doc.setFontSize(18);


    doc.text(
      "HMS - Doctor Report",
      14,
      20
    );



    const rows =
      doctors.map((doctor)=>[

        doctor.userId,

        doctor.user.fullName,

        doctor.user.email,

        doctor.user.mobile,

        doctor.department,

        doctor.specialization,

        doctor.experience+" Years",

        "₹ "+doctor.consultationFee

      ]);



    autoTable(doc,{

      startY:30,

      head:[[
        "ID",
        "Name",
        "Email",
        "Mobile",
        "Department",
        "Specialization",
        "Experience",
        "Fee"
      ]],


      body:rows

    });



    doc.save(
      "Doctors_Report.pdf"
    );

  };






  const handleDelete=async(id)=>{


    const result =
      await Swal.fire({

        title:"Delete Doctor?",

        text:"This action cannot be undone.",

        icon:"warning",

        showCancelButton:true,

        confirmButtonText:"Yes, Delete",

        confirmButtonColor:"#d33"

      });



    if(!result.isConfirmed)
      return;



    try{

      await deleteDoctor(id);


      Swal.fire({

        icon:"success",

        title:"Deleted",

        text:"Doctor deleted successfully",

        timer:1500,

        showConfirmButton:false

      });


      loadDoctors();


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
Doctors Management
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

onClick={()=>
navigate("/doctors/add")
}

>

+ Add Doctor

</button>


</div>


</div>





<input

className="form-control mb-3"

placeholder="Search doctor..."

value={keyword}

onChange={(e)=>
handleSearch(e.target.value)
}

/>




<select

className="form-select mb-3"

value={sortBy}

onChange={(e)=>
handleSort(e.target.value)
}

>

<option value="">
Sort Doctors
</option>

<option value="nameAsc">
Name A-Z
</option>

<option value="nameDesc">
Name Z-A
</option>

<option value="feeLow">
Fee Low-High
</option>

<option value="feeHigh">
Fee High-Low
</option>

<option value="experience">
Experience High-Low
</option>


</select>





<table className="table table-bordered table-hover shadow">


<thead className="table-dark">

<tr>

<th>ID</th>
<th>Name</th>
<th>Email</th>
<th>Mobile</th>
<th>Department</th>
<th>Specialization</th>
<th>Qualification</th>
<th>Experience</th>
<th>Fee</th>
<th>Action</th>

</tr>

</thead>



<tbody>


{
doctors.map((doctor)=>(


<tr key={doctor.userId}>


<td>{doctor.userId}</td>

<td>{doctor.user.fullName}</td>

<td>{doctor.user.email}</td>

<td>{doctor.user.mobile}</td>

<td>{doctor.department}</td>

<td>{doctor.specialization}</td>

<td>{doctor.qualification}</td>

<td>{doctor.experience} Years</td>

<td className="text-success fw-bold">

₹ {doctor.consultationFee}

</td>


<td>


<button

className="btn btn-warning btn-sm me-2"

onClick={()=>
navigate(
`/doctors/edit/${doctor.userId}`
)
}

>

Edit

</button>



<button

className="btn btn-danger btn-sm"

onClick={()=>
handleDelete(doctor.userId)
}

>

Delete

</button>


</td>


</tr>


))

}


</tbody>


</table>





<div className="d-flex justify-content-center gap-3">


<button

className="btn btn-secondary"

disabled={page===0}

onClick={()=>
changePage(page-1)
}

>

Previous

</button>



<b>
Page {page+1} of {totalPages}
</b>



<button

className="btn btn-secondary"

disabled={page+1>=totalPages}

onClick={()=>
changePage(page+1)
}

>

Next

</button>



</div>



</div>


</AdminLayout>

);


}


export default DoctorList;
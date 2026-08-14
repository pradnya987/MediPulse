import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

import AdminLayout from "../../layouts/AdminLayout";

import {
  getAllPharmacists,
  deletePharmacist,
} from "../../services/pharmacistService";

function PharmacistList() {

  const navigate = useNavigate();

  const [pharmacists, setPharmacists] = useState([]);

  const [search, setSearch] = useState("");

  useEffect(() => {
    loadPharmacists();
  }, []);

  const loadPharmacists = async () => {

    try {

      const data = await getAllPharmacists();

      setPharmacists(data);

    } catch (error) {

      console.error(error);

      Swal.fire(
        "Error",
        "Failed to load pharmacists",
        "error"
      );

    }

  };

  const filteredPharmacists = pharmacists.filter((pharmacist) => {

    const keyword = search.toLowerCase();

    return (
      pharmacist.user.fullName.toLowerCase().includes(keyword) ||
      pharmacist.user.email.toLowerCase().includes(keyword) ||
      pharmacist.user.mobile.includes(keyword) ||
      pharmacist.licenseNumber.toLowerCase().includes(keyword) ||
      pharmacist.qualification.toLowerCase().includes(keyword)
    );

  });

  const exportExcel = () => {

    const data = filteredPharmacists.map((pharmacist) => ({

      ID: pharmacist.userId,

      Name: pharmacist.user.fullName,

      Email: pharmacist.user.email,

      Mobile: pharmacist.user.mobile,

      Qualification: pharmacist.qualification,

      License: pharmacist.licenseNumber,

      Experience: pharmacist.experience + " Years",

      Counter: pharmacist.counterNumber

    }));

    const worksheet = XLSX.utils.json_to_sheet(data);

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Pharmacists"
    );

    const buffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });

    const file = new Blob(
      [buffer],
      {
        type:
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      }
    );

    saveAs(
      file,
      "Pharmacists_List.xlsx"
    );

  };

  const exportPDF = () => {

    const doc = new jsPDF();

    doc.setFontSize(18);

    doc.text(
      "HMS - Pharmacist Report",
      14,
      20
    );

    const rows = filteredPharmacists.map((pharmacist) => [

      pharmacist.userId,

      pharmacist.user.fullName,

      pharmacist.user.email,

      pharmacist.user.mobile,

      pharmacist.qualification,

      pharmacist.licenseNumber,

      pharmacist.experience + " Years",

      pharmacist.counterNumber

    ]);

    autoTable(doc, {

      startY: 30,

      head: [[
        "ID",
        "Name",
        "Email",
        "Mobile",
        "Qualification",
        "License",
        "Experience",
        "Counter"
      ]],

      body: rows,

    });

    doc.save(
      "Pharmacists_Report.pdf"
    );

  };

  const handleDelete = async (id) => {

    const result = await Swal.fire({

      title: "Delete Pharmacist?",

      text: "This action cannot be undone.",

      icon: "warning",

      showCancelButton: true,

      confirmButtonText: "Yes, Delete",

      confirmButtonColor: "#d33",

    });

    if (!result.isConfirmed) return;

    try {

      await deletePharmacist(id);

      Swal.fire({

        icon: "success",

        title: "Deleted",

        text: "Pharmacist deleted successfully",

        timer: 1500,

        showConfirmButton: false,

      });

      loadPharmacists();

    } catch (error) {

      console.error(error);

    }

  };
    return (

    <AdminLayout>

      <div className="container-fluid">

        <div className="d-flex justify-content-between align-items-center mb-4">

          <h2>Pharmacists Management</h2>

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
              onClick={() => navigate("/pharmacists/add")}
            >
              + Add Pharmacist
            </button>

          </div>

        </div>

        <input
          type="text"
          className="form-control mb-3"
          placeholder="Search Pharmacist..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <table className="table table-bordered table-hover shadow">

          <thead className="table-dark">

            <tr>

              <th>ID</th>

              <th>Name</th>

              <th>Email</th>

              <th>Mobile</th>

              <th>Qualification</th>

              <th>License</th>

              <th>Experience</th>

              <th>Counter</th>

              <th>Action</th>

            </tr>

          </thead>

          <tbody>

            {

              filteredPharmacists.length === 0 ?

                <tr>

                  <td
                    colSpan="9"
                    className="text-center"
                  >

                    No Pharmacists Found

                  </td>

                </tr>

                :

                filteredPharmacists.map((pharmacist) => (

                  <tr key={pharmacist.userId}>

                    <td>{pharmacist.userId}</td>

                    <td>{pharmacist.user.fullName}</td>

                    <td>{pharmacist.user.email}</td>

                    <td>{pharmacist.user.mobile}</td>

                    <td>{pharmacist.qualification}</td>

                    <td>{pharmacist.licenseNumber}</td>

                    <td>{pharmacist.experience} Years</td>

                    <td>{pharmacist.counterNumber}</td>

                    <td>

                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() =>
                          navigate(`/pharmacists/edit/${pharmacist.userId}`)
                        }
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() =>
                          handleDelete(pharmacist.userId)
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

      </div>

    </AdminLayout>

  );

}

export default PharmacistList;
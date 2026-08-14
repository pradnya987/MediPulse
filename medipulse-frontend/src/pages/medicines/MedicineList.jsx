import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

import AdminLayout from "../../layouts/AdminLayout";

import {
  getAllMedicines,
  searchMedicines,
  getMedicinesByCategory,
  deleteMedicine,
} from "../../services/medicineService";

function MedicineList() {

  const navigate = useNavigate();

  const [medicines, setMedicines] = useState([]);

  const [keyword, setKeyword] = useState("");

  const [category, setCategory] = useState("");



  useEffect(() => {

    loadMedicines();

  }, []);




  const loadMedicines = async () => {

    try {

      const data = await getAllMedicines();

      setMedicines(data);

    }
    catch (error) {

      console.error(error);

      Swal.fire(
        "Error",
        "Failed to load medicines",
        "error"
      );

    }

  };





  const handleSearch = async (value) => {

    setKeyword(value);

    try {

      if (value.trim() === "") {

        loadMedicines();

      }
      else {

        const data =
          await searchMedicines(value);

        setMedicines(data);

      }

    }
    catch (error) {

      console.error(error);

    }

  };






  const handleCategory = async (value) => {

    setCategory(value);

    try {

      if (value === "") {

        loadMedicines();

      }
      else {

        const data =
          await getMedicinesByCategory(value);

        setMedicines(data);

      }

    }
    catch (error) {

      console.error(error);

    }

  };






  const exportExcel = () => {

    const data = medicines.map((medicine) => ({

      ID: medicine.medicineId,

      Name: medicine.medicineName,

      Manufacturer: medicine.manufacturer,

      Category: medicine.category,

      Batch: medicine.batchNumber,

      Stock: medicine.stockQuantity,

      Minimum: medicine.minimumStock,

      PurchasePrice: medicine.purchasePrice,

      SellingPrice: medicine.sellingPrice,

      ExpiryDate: medicine.expiryDate,

      Status: medicine.status

    }));



    const worksheet =
      XLSX.utils.json_to_sheet(data);

    const workbook =
      XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Medicines"
    );

    const buffer =
      XLSX.write(workbook, {

        bookType: "xlsx",

        type: "array"

      });

    const file = new Blob(
      [buffer],
      {
        type:
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      }
    );

    saveAs(
      file,
      "Medicines_List.xlsx"
    );

  };








  const exportPDF = () => {

    const doc = new jsPDF();

    doc.setFontSize(18);

    doc.text(
      "HMS - Medicine Report",
      14,
      20
    );

    const rows = medicines.map((medicine) => [

      medicine.medicineId,

      medicine.medicineName,

      medicine.manufacturer,

      medicine.category,

      medicine.batchNumber,

      medicine.stockQuantity,

      medicine.sellingPrice,

      medicine.expiryDate,

      medicine.status

    ]);



    autoTable(doc, {

      startY: 30,

      head: [[

        "ID",

        "Medicine",

        "Manufacturer",

        "Category",

        "Batch",

        "Stock",

        "Price",

        "Expiry",

        "Status"

      ]],

      body: rows

    });

    doc.save(
      "Medicines_Report.pdf"
    );

  };








  const handleDelete = async (id) => {

    const result =
      await Swal.fire({

        title: "Delete Medicine?",

        text: "This action cannot be undone.",

        icon: "warning",

        showCancelButton: true,

        confirmButtonText: "Yes, Delete",

        confirmButtonColor: "#d33"

      });

    if (!result.isConfirmed)
      return;

    try {

      await deleteMedicine(id);

      Swal.fire({

        icon: "success",

        title: "Deleted",

        text: "Medicine deleted successfully",

        timer: 1500,

        showConfirmButton: false

      });

      loadMedicines();

    }
    catch (error) {

      console.error(error);

    }

  };

    return (

    <AdminLayout>

      <div className="container-fluid">

        <div className="d-flex justify-content-between mb-4">

          <h2>
            Medicines Management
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
              onClick={() => navigate("/medicines/add")}
            >
              + Add Medicine
            </button>

          </div>

        </div>



        <div className="row mb-3">

          <div className="col-md-6">

            <input
              className="form-control"
              placeholder="Search medicine..."
              value={keyword}
              onChange={(e) =>
                handleSearch(e.target.value)
              }
            />

          </div>

          <div className="col-md-3">

            <select
              className="form-select"
              value={category}
              onChange={(e) =>
                handleCategory(e.target.value)
              }
            >

              <option value="">
                All Categories
              </option>

              <option value="TABLET">Tablet</option>
              <option value="CAPSULE">Capsule</option>
              <option value="SYRUP">Syrup</option>
              <option value="INJECTION">Injection</option>
              <option value="OINTMENT">Ointment</option>
              <option value="DROPS">Drops</option>
              <option value="POWDER">Powder</option>
              <option value="OTHER">Other</option>

            </select>

          </div>

        </div>



        <table className="table table-bordered table-hover shadow">

          <thead className="table-dark">

            <tr>

              <th>ID</th>
              <th>Medicine</th>
              <th>Manufacturer</th>
              <th>Category</th>
              <th>Batch</th>
              <th>Stock</th>
              <th>Price</th>
              <th>Expiry</th>
              <th>Status</th>
              <th>Action</th>

            </tr>

          </thead>

          <tbody>

            {medicines.map((medicine) => {

              const expired =
                new Date(medicine.expiryDate) < new Date();

              const lowStock =
                medicine.stockQuantity <= medicine.minimumStock;

              return (

                <tr key={medicine.medicineId}>

                  <td>{medicine.medicineId}</td>

                  <td>{medicine.medicineName}</td>

                  <td>{medicine.manufacturer}</td>

                  <td>{medicine.category}</td>

                  <td>{medicine.batchNumber}</td>

                  <td>

                    {medicine.stockQuantity}

                    {lowStock && (

                      <span className="badge bg-warning text-dark ms-2">

                        Low Stock

                      </span>

                    )}

                  </td>

                  <td>

                    ₹ {medicine.sellingPrice}

                  </td>

                  <td>

                    {medicine.expiryDate}

                    {expired && (

                      <span className="badge bg-danger ms-2">

                        Expired

                      </span>

                    )}

                  </td>

                  <td>

                    <span className="badge bg-success">

                      {medicine.status}

                    </span>

                  </td>

                  <td>

                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() =>
                        navigate(`/medicines/edit/${medicine.medicineId}`)
                      }
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() =>
                        handleDelete(medicine.medicineId)
                      }
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              );

            })}

          </tbody>

        </table>

      </div>

    </AdminLayout>

  );

}

export default MedicineList;
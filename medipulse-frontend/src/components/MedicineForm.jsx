import { useEffect, useState } from "react";

function MedicineForm({
  initialData = null,
  onSave,
  buttonText,
}) {

  const [medicine, setMedicine] = useState({

    medicineName: "",
    manufacturer: "",
    category: "",
    batchNumber: "",
    stockQuantity: "",
    minimumStock: "",
    purchasePrice: "",
    sellingPrice: "",
    expiryDate: "",
    status: "AVAILABLE",

  });

  useEffect(() => {

    if (initialData) {

      setMedicine({

        medicineName: initialData.medicineName || "",
        manufacturer: initialData.manufacturer || "",
        category: initialData.category || "",
        batchNumber: initialData.batchNumber || "",
        stockQuantity: initialData.stockQuantity || "",
        minimumStock: initialData.minimumStock || "",
        purchasePrice: initialData.purchasePrice || "",
        sellingPrice: initialData.sellingPrice || "",
        expiryDate: initialData.expiryDate || "",
        status: initialData.status || "AVAILABLE",

      });

    }

  }, [initialData]);



  const handleChange = (e) => {

    setMedicine({

      ...medicine,
      [e.target.name]: e.target.value,

    });

  };



  const handleSubmit = (e) => {

    e.preventDefault();

    onSave({

      ...medicine,

      stockQuantity: Number(medicine.stockQuantity),
      minimumStock: Number(medicine.minimumStock),
      purchasePrice: Number(medicine.purchasePrice),
      sellingPrice: Number(medicine.sellingPrice),

    });

  };



  return (

    <div className="container">

      <div className="card shadow">

        <div className="card-header bg-primary text-white">

          <h3 className="mb-0">

            {buttonText}

          </h3>

        </div>

        <div className="card-body">

          <form onSubmit={handleSubmit}>

            <div className="row">

              <div className="col-md-6 mb-3">
                <label className="form-label">
                  Medicine Name
                </label>

                <input
                  type="text"
                  className="form-control"
                  name="medicineName"
                  value={medicine.medicineName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">
                  Manufacturer
                </label>

                <input
                  type="text"
                  className="form-control"
                  name="manufacturer"
                  value={medicine.manufacturer}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">
                  Category
                </label>

                <select
                  className="form-select"
                  name="category"
                  value={medicine.category}
                  onChange={handleChange}
                  required
                >
                  <option value="">
                    Select Category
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

              <div className="col-md-6 mb-3">
                <label className="form-label">
                  Batch Number
                </label>

                <input
                  type="text"
                  className="form-control"
                  name="batchNumber"
                  value={medicine.batchNumber}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">
                  Stock Quantity
                </label>

                <input
                  type="number"
                  className="form-control"
                  name="stockQuantity"
                  value={medicine.stockQuantity}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">
                  Minimum Stock
                </label>

                <input
                  type="number"
                  className="form-control"
                  name="minimumStock"
                  value={medicine.minimumStock}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">
                  Purchase Price
                </label>

                <input
                  type="number"
                  step="0.01"
                  className="form-control"
                  name="purchasePrice"
                  value={medicine.purchasePrice}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">
                  Selling Price
                </label>

                <input
                  type="number"
                  step="0.01"
                  className="form-control"
                  name="sellingPrice"
                  value={medicine.sellingPrice}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">
                  Expiry Date
                </label>

                <input
                  type="date"
                  className="form-control"
                  name="expiryDate"
                  value={medicine.expiryDate}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">
                  Status
                </label>

                <select
                  className="form-select"
                  name="status"
                  value={medicine.status}
                  onChange={handleChange}
                  required
                >
                  <option value="AVAILABLE">
                    Available
                  </option>

                  <option value="OUT_OF_STOCK">
                    Out Of Stock
                  </option>

                  <option value="DISCONTINUED">
                    Discontinued
                  </option>

                </select>

              </div>

            </div>

            <button
              type="submit"
              className="btn btn-success"
            >
              {buttonText}
            </button>

          </form>

        </div>

      </div>

    </div>

  );

}

export default MedicineForm;
import { useEffect, useState } from "react";
import "./Content.css";

export default function Content() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  // Add Popup states
  const [showAddPopup, setShowAddPopup] = useState(false);
  const [addForm, setAddForm] = useState({ Name: "", ID: "" });
  const [addSaving, setAddSaving] = useState(false);
  const [addStatus, setAddStatus] = useState(null);

  // View/Edit Popup states
  const [showViewPopup, setShowViewPopup] = useState(false);
  const [currentRow, setCurrentRow] = useState(null);
  const [viewForm, setViewForm] = useState({ Name: "", ID: "" });
  const [viewSaving, setViewSaving] = useState(false);
  const [viewStatus, setViewStatus] = useState(null);

  // Fetch data
  const fetchData = async () => {
    try {
      const res = await fetch("https://donotrentlistserver.onrender.com/api/donotrent");
      const result = await res.json();
      setData(result);
    } catch (err) {
      console.error("Error fetching data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // --- FILTERING ---
  const filteredData = data.filter((item) =>
    item.Name.toLowerCase().includes(search.toLowerCase())
  );

  // --- PAGINATION LOGIC ---
  const totalPages = Math.ceil(filteredData.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const paginatedData = filteredData.slice(
    startIndex,
    startIndex + rowsPerPage
  );

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };
  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  // Reset page when search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  // --- ADD HANDLER ---
  const handleAdd = async () => {
    if (!addForm.Name.trim()) return;

    setAddSaving(true);
    setAddStatus(null);

    try {
      const res = await fetch("https://donotrentlistserver.onrender.com/api/donotrent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(addForm),
      });
      if (!res.ok) throw new Error("Failed to save");
      const savedData = await res.json();
      setData([...data, savedData]);
      setAddStatus("success");
      setAddForm({ Name: "", ID: "" });

      setTimeout(() => {
        setShowAddPopup(false);
        setAddStatus(null);
      }, 2000);
    } catch (err) {
      console.error(err);
      setAddStatus("error");
    } finally {
      setAddSaving(false);
    }
  };

  // --- VIEW / UPDATE / DELETE HANDLER ---
  const openViewPopup = (row) => {
    setCurrentRow(row);
    setViewForm({ Name: row.Name, ID: row.ID || "" });
    setShowViewPopup(true);
    setViewStatus(null);
  };

  const handleUpdate = async () => {
    if (!viewForm.Name.trim()) return;
    setViewSaving(true);
    setViewStatus(null);

    try {
      const res = await fetch(
        `https://donotrentlistserver.onrender.com/api/donotrent/${currentRow._id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(viewForm),
        }
      );
      if (!res.ok) throw new Error("Failed to update");
      const updatedData = await res.json();

      setData(
        data.map((item) => (item._id === currentRow._id ? updatedData : item))
      );
      setViewStatus("success");

      setTimeout(() => {
        setShowViewPopup(false);
        setViewStatus(null);
      }, 2000);
    } catch (err) {
      console.error(err);
      setViewStatus("error");
    } finally {
      setViewSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!currentRow) return;
    setViewSaving(true);
    setViewStatus(null);

    try {
      const res = await fetch(
        `https://donotrentlistserver.onrender.com/api/donotrent/name/${encodeURIComponent(
          currentRow.Name
        )}`,
        {
          method: "DELETE",
        }
      );
      if (!res.ok) throw new Error("Failed to delete");

      setData(data.filter((item) => item.Name !== currentRow.Name));
      setViewStatus("delete");

      setTimeout(() => {
        setShowViewPopup(false);
        setViewStatus(null);
      }, 2000);
    } catch (err) {
      console.error(err);
      setViewStatus("error");
    } finally {
      setViewSaving(false);
    }
  };

  return (
    <section id="search-section" className="content-wrapper">
      <div className="content-title show">Search Here</div>

      <div className="container">
        <table className="custom-table">
          <tbody>
            <tr>
              <td colSpan="3" className="table-title">
                Do Not Rent List
              </td>
            </tr>

            <tr>
              <td colSpan="3">
                <div className="search-row">
                  <label className="search-label">Search</label>
                  <div className="search-box">
                    <span className="search-icon">🔍</span>
                    <input
                      type="text"
                      placeholder="Search by Name"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                  </div>
                  <button
                    className="add-btn large-btn"
                    onClick={() => setShowAddPopup(true)}
                  >
                    ＋
                  </button>
                </div>
              </td>
            </tr>

            <tr className="table-header">
              <th>Name</th>
              <th>ID</th>
              <th>Action</th>
            </tr>

            {loading ? (
              <tr>
                <td colSpan="3" className="not-found">
                  Loading...
                </td>
              </tr>
            ) : paginatedData.length > 0 ? (
              paginatedData.map((item) => (
                <tr key={item._id}>
                  <td>{item.Name}</td>
                  <td>{item.ID || "-"}</td>
                  <td>
                    <button
                      className="action-btn"
                      onClick={() => openViewPopup(item)}
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="not-found">
                  Not Found
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Pagination buttons */}
        {filteredData.length > rowsPerPage && (
          <div className="pagination">
            <button
              className="pagination-btn"
              onClick={handlePrevPage}
              disabled={currentPage === 1}
            >
              ← Previous
            </button>
            <span className="pagination-info">
              Page {currentPage} of {totalPages}
            </span>
            <button
              className="pagination-btn"
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
            >
              Next →
            </button>
          </div>
        )}
      </div>

      {/* ADD POPUP */}
      {showAddPopup && (
        <div className="popup-overlay">
          <div className="popup-content">
            <h3>Add to Do Not Rent List</h3>
            <div
              className="popup-close"
              onClick={() => setShowAddPopup(false)}
            >
              ✖
            </div>
            <div className="popup-field">
              <label>Name*</label>
              <input
                type="text"
                value={addForm.Name}
                onChange={(e) =>
                  setAddForm({ ...addForm, Name: e.target.value })
                }
              />
            </div>
            <div className="popup-field">
              <label>ID (Optional)</label>
              <input
                type="text"
                value={addForm.ID}
                onChange={(e) =>
                  setAddForm({ ...addForm, ID: e.target.value })
                }
              />
            </div>
            {addSaving && <p className="popup-status">Saving...</p>}
            {addStatus === "success" && (
              <p className="popup-status success">✅ Saved successfully!</p>
            )}
            {addStatus === "error" && (
              <p className="popup-status error">❌ Please try again</p>
            )}
            <div className="popup-buttons">
              <button
                className="add-btn large-btn"
                onClick={handleAdd}
                disabled={addSaving}
              >
                ADD
              </button>
              <button
                className="action-btn"
                onClick={() => setShowAddPopup(false)}
                disabled={addSaving}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* VIEW POPUP */}
      {showViewPopup && currentRow && (
        <div className="popup-overlay">
          <div className="popup-content">
            <h3>View / Update Do Not Rent</h3>
            <div
              className="popup-close"
              onClick={() => setShowViewPopup(false)}
            >
              ✖
            </div>

            <div className="popup-field">
              <label>Name*</label>
              <input
                type="text"
                value={viewForm.Name}
                onChange={(e) =>
                  setViewForm({ ...viewForm, Name: e.target.value })
                }
              />
            </div>
            <div className="popup-field">
              <label>ID (Optional)</label>
              <input
                type="text"
                value={viewForm.ID}
                onChange={(e) =>
                  setViewForm({ ...viewForm, ID: e.target.value })
                }
              />
            </div>

            {viewSaving && <p className="popup-status">Processing...</p>}
            {viewStatus === "success" && (
              <p className="popup-status success">✅ Update done!</p>
            )}
            {viewStatus === "delete" && (
              <p className="popup-status success">✅ Deleted successfully!</p>
            )}
            {viewStatus === "error" && (
              <p className="popup-status error">❌ Please try again</p>
            )}

            <div className="popup-buttons">
              <button
                className="add-btn large-btn"
                onClick={handleUpdate}
                disabled={viewSaving}
              >
                Update
              </button>
              <button
                className="action-btn"
                onClick={handleDelete}
                disabled={viewSaving}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

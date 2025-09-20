import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API_URL = "http://localhost:5000/api/modul";

function Moduls() {
  const [moduls, setModuls] = useState([]);
  const [selectedKelas, setSelectedKelas] = useState("all");

  const fetchModuls = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setModuls(data);
  };

  useEffect(() => {
    fetchModuls();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Yakin mau hapus modul ini?")) {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      fetchModuls();
    }
  };

  // filter modul sesuai kelas yang dipilih
  const filteredModuls =
    selectedKelas === "all"
      ? moduls
      : moduls.filter((m) => m.kelas === selectedKelas);

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ marginBottom: "20px" }}>Modul List</h1>

      {/* Tombol tambah modul */}
      <Link to="/moduls/add">
        <button
          style={{
            marginBottom: "20px",
            padding: "10px 20px",
            background: "blue",
            color: "white",
            borderRadius: "5px",
          }}
        >
          + Add Modul
        </button>
      </Link>

      {/* Filter kelas (3 tombol tetap) */}
      <div style={{ marginBottom: "20px" }}>
        <button
          onClick={() => setSelectedKelas("all")}
          style={{
            marginRight: "10px",
            padding: "8px 16px",
            background: selectedKelas === "all" ? "#1e40af" : "#6b7280",
            color: "white",
            borderRadius: "5px",
            border: "none",
            cursor: "pointer",
          }}
        >
          Semua
        </button>
        <button
          onClick={() => setSelectedKelas("Web")}
          style={{
            marginRight: "10px",
            padding: "8px 16px",
            background: selectedKelas === "Web" ? "#1e40af" : "#6b7280",
            color: "white",
            borderRadius: "5px",
            border: "none",
            cursor: "pointer",
          }}
        >
          Web
        </button>
        <button
          onClick={() => setSelectedKelas("Desain")}
          style={{
            marginRight: "10px",
            padding: "8px 16px",
            background: selectedKelas === "Desain" ? "#1e40af" : "#6b7280",
            color: "white",
            borderRadius: "5px",
            border: "none",
            cursor: "pointer",
          }}
        >
          Desain
        </button>
        <button
          onClick={() => setSelectedKelas("Mobile")}
          style={{
            marginRight: "10px",
            padding: "8px 16px",
            background: selectedKelas === "Mobile" ? "#1e40af" : "#6b7280",
            color: "white",
            borderRadius: "5px",
            border: "none",
            cursor: "pointer",
          }}
        >
          Mobile
        </button>
      </div>

      {/* Tabel modul */}
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead style={{ background: "#1e40af", color: "white" }}>
          <tr>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>ID</th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Judul</th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>
              Deskripsi
            </th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>
              Tanggal
            </th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>
              Kelas
            </th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>
              Dokumen
            </th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {filteredModuls.map((modul) => (
            <tr key={modul.id}>
              <td style={{ border: "1px solid #ddd", padding: "10px" }}>
                {modul.id}
              </td>
              <td style={{ border: "1px solid #ddd", padding: "10px" }}>
                {modul.judul}
              </td>
              <td style={{ border: "1px solid #ddd", padding: "10px" }}>
                {modul.deskripsi}
              </td>
              <td style={{ border: "1px solid #ddd", padding: "10px" }}>
                {new Date(modul.tgl).toLocaleDateString("id-ID")}
              </td>
              <td style={{ border: "1px solid #ddd", padding: "10px" }}>
                {modul.kelas}
              </td>
              <td style={{ border: "1px solid #ddd", padding: "10px" }}>
                {modul.dokumen ? (
                  <a href={modul.dokumen} target="_blank" rel="noreferrer">
                    View
                  </a>
                ) : (
                  "-"
                )}
              </td>
              <td style={{ border: "1px solid #ddd", padding: "10px" }}>
                <Link to={`/moduls/edit/${modul.id}`}>
                  <button
                    style={{
                      background: "orange",
                      color: "white",
                      padding: "5px 10px",
                      marginRight: "5px",
                    }}
                  >
                    Edit
                  </button>
                </Link>
                <button
                  onClick={() => handleDelete(modul.id)}
                  style={{
                    background: "red",
                    color: "white",
                    padding: "5px 10px",
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Moduls;


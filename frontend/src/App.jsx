import { useEffect, useState } from "react";
import axios from "axios";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
 CartesianGrid,
  Legend
} from "recharts";

function App() {

  const [records, setRecords] = useState([]);
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
  const [sourceType, setSourceType] = useState("sap");
  const [loading, setLoading] = useState(false);

  const fetchRecords = () => {

    axios.get(
      "http://127.0.0.1:8000/api/records/"
    )
    .then((response) => {
      setRecords(response.data);
    });

  };

  useEffect(() => {
    fetchRecords();
  }, []);

  const handleUpload = async () => {

    if (!file) {
      alert("Please select CSV file");
      return;
    }

    setLoading(true);

    const formData = new FormData();

    formData.append("file", file);

    formData.append(
      "source_type",
      sourceType
    );

    try {

      const response = await axios.post(
        "http://127.0.0.1:8000/api/upload/",
        formData
      );

      setMessage(response.data.message);

      fetchRecords();

      setLoading(false);

    } catch (error) {

      console.log(error);

      setLoading(false);

    }

  };

  const approveRecord = async (id) => {

    await axios.post(
      `http://127.0.0.1:8000/api/approve/${id}/`
    );

    fetchRecords();
  };

  const rejectRecord = async (id) => {

    await axios.post(
      `http://127.0.0.1:8000/api/reject/${id}/`
    );

    fetchRecords();
  };

  const statusData = [
    {
      name: "Approved",
      value: records.filter(
        (record) => record.status === "approved"
      ).length
    },
    {
      name: "Rejected",
      value: records.filter(
        (record) => record.status === "rejected"
      ).length
    },
    {
      name: "Pending",
      value: records.filter(
        (record) => record.status === "pending"
      ).length
    }
  ];

  const suspiciousData = [
    {
      name: "Suspicious",
      value: records.filter(
        (record) => record.suspicious
      ).length
    },
    {
      name: "Normal",
      value: records.filter(
        (record) => !record.suspicious
      ).length
    }
  ];

  return (

    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f4f7fb",
        padding: "40px",
        fontFamily: "Arial"
      }}
    >

      <div
        style={{
          maxWidth: "1300px",
          margin: "auto",
          backgroundColor: "white",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)"
        }}
      >

        <h1
          style={{
            textAlign: "center",
            color: "#1e293b",
            marginBottom: "30px"
          }}
        >
          Breathe ESG Dashboard
        </h1>

        <div
          style={{
            marginBottom: "30px",
            padding: "20px",
            backgroundColor: "#eef2ff",
            borderRadius: "10px"
          }}
        >

          <h2 style={{ marginBottom: "15px" }}>
            Upload ESG Data
          </h2>

          <select
            value={sourceType}
            onChange={(e) =>
              setSourceType(e.target.value)
            }
            style={{
              padding: "10px",
              borderRadius: "6px",
              marginRight: "10px"
            }}
          >

            <option value="sap">
              SAP Fuel Data
            </option>

            <option value="utility">
              Utility Electricity
            </option>

            <option value="travel">
              Corporate Travel
            </option>

          </select>

          <input
            type="file"
            onChange={(e) =>
              setFile(e.target.files[0])
            }
          />

          <button
            onClick={handleUpload}
            style={{
              marginLeft: "10px",
              padding: "10px 20px",
              backgroundColor: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer"
            }}
          >
            {loading ? "Uploading..." : "Upload"}
          </button>

          <button
            onClick={() => {
              window.open(
                "http://127.0.0.1:8000/api/export/"
              );
            }}
            style={{
              marginLeft: "10px",
              padding: "10px 20px",
              backgroundColor: "#0f766e",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer"
            }}
          >
            Export CSV
          </button>

          <p
            style={{
              color: "green",
              marginTop: "10px"
            }}
          >
            {message}
          </p>

        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "20px",
            marginBottom: "30px"
          }}
        >

          <div style={cardStyle}>
            <h3>Total Records</h3>
            <h1>{records.length}</h1>
          </div>

          <div style={cardStyle}>
            <h3>Approved</h3>
            <h1>
              {
                records.filter(
                  (record) =>
                    record.status === "approved"
                ).length
              }
            </h1>
          </div>

          <div style={cardStyle}>
            <h3>Rejected</h3>
            <h1>
              {
                records.filter(
                  (record) =>
                    record.status === "rejected"
                ).length
              }
            </h1>
          </div>

          <div style={cardStyle}>
            <h3>Suspicious</h3>
            <h1>
              {
                records.filter(
                  (record) =>
                    record.suspicious
                ).length
              }
            </h1>
          </div>

        </div>

        <div
          style={{
            display: "flex",
            gap: "30px",
            marginBottom: "40px",
            justifyContent: "center",
            flexWrap: "wrap"
          }}
        >

          <div style={chartContainer}>

            <h3>Status Overview</h3>

            <PieChart
              width={300}
              height={300}
            >

              <Pie
                data={statusData}
                dataKey="value"
                outerRadius={100}
                label
              >
                <Cell fill="#22c55e" />
                <Cell fill="#dc2626" />
                <Cell fill="#facc15" />
              </Pie>

              <Tooltip />

            </PieChart>

          </div>

          <div style={chartContainer}>

            <h3>Suspicious Records</h3>

            <BarChart
              width={400}
              height={300}
              data={suspiciousData}
            >

              <CartesianGrid
                strokeDasharray="3 3"
              />

              <XAxis dataKey="name" />

              <YAxis />

              <Tooltip />

              <Legend />

              <Bar
                dataKey="value"
                fill="#2563eb"
              />

            </BarChart>

          </div>

        </div>

        <input
          type="text"
          placeholder="Search category..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "20px",
            borderRadius: "8px",
            border: "1px solid #ccc"
          }}
        />

        <h2
          style={{
            marginBottom: "20px",
            color: "#1e293b"
          }}
        >
          Emission Records
        </h2>

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse"
          }}
        >

          <thead>

            <tr
              style={{
                backgroundColor: "#2563eb",
                color: "white"
              }}
            >

              <th style={thStyle}>ID</th>
              <th style={thStyle}>Source</th>
              <th style={thStyle}>Scope</th>
              <th style={thStyle}>Category</th>
              <th style={thStyle}>Emission</th>
              <th style={thStyle}>Status</th>
              <th style={thStyle}>Suspicious</th>
              <th style={thStyle}>Action</th>

            </tr>

          </thead>

          <tbody>

            {records.length === 0 && (

              <tr>

                <td
                  colSpan="8"
                  style={{
                    textAlign: "center",
                    padding: "20px"
                  }}
                >
                  No records uploaded yet
                </td>

              </tr>

            )}

            {records
              .filter((record) =>
                record.category
                  .toLowerCase()
                  .includes(search.toLowerCase())
              )
              .map((record) => (

              <tr
                key={record.id}
                style={{
                  backgroundColor:
                    record.suspicious
                      ? "#fee2e2"
                      : "white"
                }}
              >

                <td style={tdStyle}>
                  {record.id}
                </td>

                <td style={tdStyle}>
                  {record.source_type}
                </td>

                <td style={tdStyle}>
                  {record.scope}
                </td>

                <td style={tdStyle}>
                  {record.category}
                </td>

                <td style={tdStyle}>
                  {record.emissions_kg_co2e}
                </td>

                <td style={tdStyle}>

                  <span
                    style={{
                      padding: "5px 10px",
                      borderRadius: "20px",
                      backgroundColor:
                        record.status ===
                        "approved"
                          ? "#22c55e"
                          : record.status ===
                            "rejected"
                          ? "#dc2626"
                          : "#facc15",
                      color: "white"
                    }}
                  >
                    {record.status}
                  </span>

                </td>

                <td style={tdStyle}>
                  {record.suspicious
                    ? "⚠️ Yes"
                    : "No"}
                </td>

                <td style={tdStyle}>

                  <button
                    onClick={() =>
                      approveRecord(
                        record.id
                      )
                    }
                    style={{
                      padding: "8px 15px",
                      backgroundColor:
                        "#16a34a",
                      color: "white",
                      border: "none",
                      borderRadius: "5px",
                      cursor: "pointer"
                    }}
                  >
                    Approve
                  </button>

                  <button
                    onClick={() =>
                      rejectRecord(
                        record.id
                      )
                    }
                    style={{
                      padding: "8px 15px",
                      backgroundColor:
                        "#dc2626",
                      color: "white",
                      border: "none",
                      borderRadius: "5px",
                      cursor: "pointer",
                      marginLeft: "10px"
                    }}
                  >
                    Reject
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

const cardStyle = {
  backgroundColor: "#2563eb",
  color: "white",
  padding: "20px",
  borderRadius: "10px",
  textAlign: "center",
  boxShadow:
    "0 0 10px rgba(0,0,0,0.1)"
};

const chartContainer = {
  backgroundColor: "white",
  padding: "20px",
  borderRadius: "10px",
  boxShadow:
    "0 0 10px rgba(0,0,0,0.1)"
};

const thStyle = {
  padding: "15px",
  textAlign: "left"
};

const tdStyle = {
  padding: "15px",
  borderBottom: "1px solid #ddd"
};

export default App;
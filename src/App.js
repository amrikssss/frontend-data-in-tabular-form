import React, { useState } from "react";
import FileUpload from "./FileUpload";
import ChemicalTable from "./ChemicalTable";
import { Button } from "@mui/material";

function App() {
  const [rows, setRows] = useState([]);
  const [imagePreviewUrl, setImagePreviewUrl] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingError, setProcessingError] = useState(null);

 function handleFileSelected(files) {
  if (!files || files.length === 0) return;
  const file = files[0];

  setImagePreviewUrl(file.type.startsWith("image/") ? URL.createObjectURL(file) : null);
  setIsProcessing(true);
  setProcessingError(null);
  setRows([]);

  const formData = new FormData();
  formData.append("file", file);

  fetch("/upload", {  // Use "http://localhost:3001/upload" if no proxy setup
    method: "POST",
    body: formData,
  })
    .then(async (res) => {
      const text = await res.text();
      try {
        return JSON.parse(text);
      } catch {
        throw new Error("Invalid JSON response from server: " + text);
      }
    })
    .then((response) => {
      setIsProcessing(false);
      if (response.data) {
        let data = response.data;
        console.log('Raw response data:', data);
        if (!Array.isArray(data)) data = [data];

        const normalizedRows = data.map((row, index) => ({
          id: row.id ?? index + 1,
          Plant: row.plant || row.Plant || "",
          Batch: row.batch || row.Batch || "",
          "Heat No": row.heat_no || row["Heat No"] || "",
          "Report Type": row.report_type || row["Report Type"] || "",
          C: row.c || row.C || "",
          Mn: row.mn || row.Mn || "",
          Si: row.si || row.Si || "",
          S: row.s || row.S || "",
          P: row.p || row.P || "",
          Al: row.al || row.Al || "",
          "Al (Sol)": row.al_sol || row["Al (Sol)"] || "",
          Nb: row.nb || row.Nb || "",
          V: row.v || row.V || "",
          Ti: row.ti || row.Ti || "",
          Cr: row.cr || row.Cr || "",
          Mo: row.mo || row.Mo || "",
          Cu: row.cu || row.Cu || "",
          Ni: row.ni || row.Ni || "",
          N: row.n || row.N || "",
          B: row.b || row.B || "",
          Ca: row.ca || row.Ca || "",
          "Al/N": row.al_n || row["Al/N"] || "",
          "Cu+Ni+Cr+Mo+V": row.cu_ni_cr_mo_v || row["Cu+Ni+Cr+Mo+V"] || "",
          "Nb+V+Ti": row.nb_v_ti || row["Nb+V+Ti"] || "",
          "Nb+V": row.nb_v || row["Nb+V"] || "",
          "Cu+Ni": row.cu_ni || row["Cu+Ni"] || "",
          CEIIW: row.ceiiw || row.CEIIW || "",
          CEPCM: row.cepcm || row.CEPCM || "",
        }));

        setRows(normalizedRows);
      } else if (response.error) {
        setProcessingError(response.error);
      }
    })
    .catch((err) => {
      setIsProcessing(false);
      setProcessingError("Network error: " + err.message);
    });
}


  const handleSave = () => {
    fetch("/save", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(rows),
    })
      .then((res) => res.json())
      .then((response) => {
        if (response.success) {
          alert("Data saved successfully!");
        } else {
          alert("Failed to save data.");
        }
      })
      .catch((err) => alert("Network error while saving: " + err));
  };

  return (
    <div>
      <h2>Chemical Data Uploader</h2>
      <FileUpload onFileSelected={handleFileSelected} />

      {imagePreviewUrl && (
        <div style={{ marginTop: 20 }}>
          <img
            src={imagePreviewUrl}
            alt="Preview"
            style={{ maxWidth: "100%", height: "auto", border: "1px solid #ddd", borderRadius: 4 }}
          />
          {isProcessing && <p style={{ marginTop: 10 }}>Processing file…</p>}
          {processingError && <p style={{ color: "red" }}>Error: {processingError}</p>}
        </div>
      )}

      {!imagePreviewUrl && isProcessing && <p style={{ marginTop: 10 }}>Processing file…</p>}

      {rows && rows.length > 0 && (
        <>
          <ChemicalTable data={rows} />
          <Button variant="contained" onClick={handleSave} style={{ marginTop: 20 }}>
            Save
          </Button>
        </>
      )}
    </div>
  );
}

export default App;

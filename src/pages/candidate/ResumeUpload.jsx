import { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";

function ResumeUpload() {

  const [selectedFile, setSelectedFile] = useState(null);

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  const handleUpload = () => {
    if (!selectedFile) {
      alert("Please select a resume.");
      return;
    }

    alert(`Resume "${selectedFile.name}" uploaded successfully!`);
  };

  return (
    <DashboardLayout>

      <h2 className="mb-4">Resume Upload</h2>

      <div className="card shadow-sm p-4">

        <label className="form-label">
          Upload Resume (PDF)
        </label>

        <input
          type="file"
          accept=".pdf"
          className="form-control"
          onChange={handleFileChange}
        />

        {selectedFile && (
          <div className="mt-3">
            <strong>Selected File:</strong> {selectedFile.name}
          </div>
        )}

        <button
          className="btn btn-primary mt-4"
          onClick={handleUpload}
        >
          Upload Resume
        </button>

      </div>

    </DashboardLayout>
  );
}

export default ResumeUpload;
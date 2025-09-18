import React from 'react';

function FileUpload({ onFileSelected }) {
  const handleChange = (event) => {
    const files = event.target.files;
    if (files.length > 0) {
      onFileSelected(files);
    }
  };

  return (
    <input
      type="file"
      accept=".jpg,.jpeg,.png,.xlsx,.xls,.doc,.docx,.csv"  // Added .csv here
      onChange={handleChange}
    />
  );
}

export default FileUpload;

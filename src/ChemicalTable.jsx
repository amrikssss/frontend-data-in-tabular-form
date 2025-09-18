import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';

function ChemicalTable({ data }) {
  const safeData = Array.isArray(data) ? data : [];

  const rows = safeData.map((row, index) => ({
    id: row.id ?? index + 1,
    ...row,
  }));

  const columns = safeData.length > 0
    ? Object.keys(safeData[0]).map((key) => ({
        field: key,
        headerName: key.replace(/_/g, ' ').toUpperCase(),
        width: 150,
      }))
    : [];
console.log('ChemicalTable data:', rows);

  return (
    <div style={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        pageSize={5}
        rowsPerPageOptions={[5, 10, 20]}
        disableSelectionOnClick
        getRowId={(row) => row.id}
      />
    </div>
  );
}

export default ChemicalTable;

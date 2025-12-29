import React, { useState, useEffect } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { Box, Button } from '@mui/material';
import { getChartData, saveTableData, loadTableData } from '../services/supersetApi';

const EditableSupersetTable = () => {
  const [rows, setRows] = useState([]);
  const [columns, setColumns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const saved = loadTableData();
    if (saved && saved.length > 0) {
      generateColumns(saved);
      setRows(saved);
    } else {
      const data = await getChartData();
      if (data && data.length > 0) {
        generateColumns(data);
        setRows(data);
      }
    }
    setLoading(false);
  };

  const generateColumns = (data) => {
    if (!data || data.length === 0) return;
    const sample = data[0];
    const cols = Object.keys(sample).map(key => ({
      field: key,
      headerName: key,
      width: 150,
      editable: true,
    }));
    setColumns(cols);
  };

  const handleCellEdit = (params) => {
    const updatedRows = rows.map(row => 
      row.id === params.id ? { ...row, [params.field]: params.value } : row
    );
    setRows(updatedRows);
    saveTableData(updatedRows);
  };

  const addRow = () => {
    const newRow = { id: Date.now() };
    columns.forEach(col => {
      newRow[col.field] = col.field === 'id' ? Date.now() : '';
    });
    const updated = [...rows, newRow];
    setRows(updated);
    saveTableData(updated);
  };

  const deleteRow = (id) => {
    const updated = rows.filter(row => row.id !== id);
    setRows(updated);
    saveTableData(updated);
  };

  const addColumn = () => {
    const colName = prompt('Введите имя нового столбца:');
    if (colName && !columns.find(c => c.field === colName)) {
      const newCol = {
        field: colName,
        headerName: colName,
        width: 150,
        editable: true,
      };
      setColumns([...columns, newCol]);
      const updatedRows = rows.map(row => ({
        ...row,
        [colName]: ''
      }));
      setRows(updatedRows);
      saveTableData(updatedRows);
    }
  };

  return (
    <Box sx={{ height: '100%', width: '100%', p: 2 }}>
      <Box sx={{ mb: 2 }}>
        <Button onClick={addRow} variant="contained" sx={{ mr: 1 }}>
          + Добавить строку
        </Button>
        <Button onClick={addColumn} variant="outlined">
          + Добавить столбец
        </Button>
      </Box>
      
      <DataGrid
        rows={rows}
        columns={[...columns, {
          field: 'actions',
          headerName: 'Действия',
          width: 100,
          renderCell: (params) => (
            <Button 
              size="small" 
              color="error"
              onClick={() => deleteRow(params.row.id)}
            >
              Удалить
            </Button>
          )
        }]}
        loading={loading}
        onCellEditStop={handleCellEdit}
        experimentalFeatures={{ newEditingApi: true }}
        disableSelectionOnClick
      />
    </Box>
  );
};

export default EditableSupersetTable;
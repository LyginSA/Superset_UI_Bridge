import React from 'react';
import { Container, Typography, Box } from '@mui/material';
import EditableSupersetTable from './components/EditableSupersetTable';

function App() {
  return (
    <Container maxWidth="xl" sx={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ p: 2, borderBottom: '1px solid #e0e0e0' }}>
        <Typography variant="h4" component="h1">
          Superset Dashboard Interface
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Редактируемая таблица (верхняя половина экрана)
        </Typography>
      </Box>
      
      <Box sx={{ flexGrow: 1, overflow: 'hidden' }}>
        <EditableSupersetTable />
      </Box>
      
      <Box sx={{ p: 2, borderTop: '1px solid #e0e0e0', height: '50%' }}>
        <Typography variant="h6">Место для чартов Superset (нижняя половина)</Typography>
      </Box>
    </Container>
  );
}

export default App;
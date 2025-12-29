import axios from 'axios';

const API_URL = process.env.REACT_APP_SUPERSET_URL;
const TOKEN = process.env.REACT_APP_SUPERSET_TOKEN;
const CHART_ID = process.env.REACT_APP_CHART_ID;

const api = axios.create({
  baseURL: `${API_URL}/api/v1`,
  headers: {
    'Authorization': `Bearer ${TOKEN}`,
    'Content-Type': 'application/json',
  },
});

// Получение данных чарта
export const getChartData = async () => {
  try {
    const response = await api.post('/chart/data', {
      result_type: 'full',
      queries: [{
        columns: [],
        metrics: [],
        filters: [],
      }]
    }, {
      params: { q: `(0,${CHART_ID},0)` }
    });
    return response.data.result[0].data;
  } catch (error) {
    console.error('API Error:', error);
    return [];
  }
};

// Сохранение/загрузка данных
export const saveTableData = (data) => {
  localStorage.setItem('superset_table_data', JSON.stringify(data));
};

export const loadTableData = () => {
  const saved = localStorage.getItem('superset_table_data');
  return saved ? JSON.parse(saved) : null;
};
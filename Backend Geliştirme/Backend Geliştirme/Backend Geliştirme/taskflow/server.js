const express = require('express');
const logger = require('./src/middleware/logger');
const errorHandler = require('./src/middleware/errorHandler');
const taskRoutes = require('./src/routes/taskRoutes');
const reportRoutes = require('./src/routes/reportRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(logger);

app.get('/', (req, res) => {
  res.json({ name: 'TaskFlow API', version: '1.0.0', status: 'ok' });
});

app.use('/tasks', taskRoutes);
app.use('/reports', reportRoutes);

app.use((req, res) => {
  res.status(404).json({ message: 'Endpoint bulunamadi' });
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`TaskFlow ${PORT} portunda calisiyor`);
});

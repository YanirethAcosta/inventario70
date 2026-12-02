const express = require('express');
const cors = require('cors');
const productoRoutes = require('./router/productoRouter');
const app = express();
const PORT = process.env.PORT || 3000;

//midelware
app.use(cors());
app.use(express.json());

app.use('/', productoRoutes);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

const express = require('express');
const ProductoControlador = require('../controlador/productoControlador');
const router = express.Router();

router.get('/productos', ProductoControlador.todosProductos);
router.get('/productoI/:id', ProductoControlador.busquedaPorId);
router.get('/productoP/:producto', ProductoControlador.busquedaPorProducto);
router.post('/productos', ProductoControlador.crearProducto);
router.put('/productos/:id', ProductoControlador.editarProducto);
router.delete('/productos/:id', ProductoControlador.borrarProducto);

module.exports = router;
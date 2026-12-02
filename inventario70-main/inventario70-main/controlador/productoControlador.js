const ProductoModel = require('../modelo/modeloProducto');

class ProductoControlador {
  static async todosProductos(req, res) {
    try {
      const productos = await ProductoModel.todoProducto();
      res.json(productos);
    } catch (err) {
      res.status(500).json({ error: 'Hubo un error al obtener los productos' });
    }
  }

  static async busquedaPorId(req, res) {
    const { id } = req.params;
    try {
      const producto = await ProductoModel.buscarPorId(id);
      if (!producto) {
        return res.status(404).json({ error: 'Producto no encontrado' });
      }
      res.json(producto);
    } catch (err) {
      res.status(500).json({ error: 'Hubo un error al obtener el producto' });
    }
  }

  static async busquedaPorProducto(req, res) {
    const { producto} = req.params;
    try {
      const prod = await ProductoModel.buscarPorProducto(producto);
      if (!prod) {
        return res.status(404).json({ error: 'Producto no encontrado' });
      }
      res.json(prod);
    } catch (err) {
      res.status(500).json({ error: 'Hubo un error al obtener el producto' });
    }
  }
  static async crearProducto(req, res) {
    const { articulo } = req.body;
    try {
      const result = await ProductoModel.crearProducto(articulo);
      res.status(201).json({ message: 'Producto creado', idProducto: result.insertId });
    } catch (err) {
      res.status(500).json({ error: 'Hubo un error al crear el producto' });
    }
  }

  static async editarProducto(req, res) {
    const { id } = req.params;
    const { articulo } = req.body;
    try {
      const result = await ProductoModel.modificarProducto(id, articulo);
      if (result.affectedRows === 0) {
        return res.status(404).json({ error: 'Producto no encontrado' });
      }
      res.json({ message: 'Producto actualizado' });
    } catch (err) {
      res.status(500).json({ error: 'Hubo un error al actualizar el producto' });
    }
  }

  static async borrarProducto(req, res) {
    const { id } = req.params;
    try {
      const result = await ProductoModel.eiminarProducto(id);
      if (result.affectedRows === 0) {
        return res.status(404).json({ error: 'Producto no encontrado' });
      }
      res.json({ message: 'Producto eliminado' });
    } catch (err) {
      res.status(500).json({ error: 'Hubo un error al eliminar el producto' });
    }
  }
}

module.exports = ProductoControlador;

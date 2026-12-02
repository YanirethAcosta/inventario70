const dbService = require('./bd/Conexion');

class modeloProducto {

  static async todoProducto() {
    const query = 'SELECT * FROM producto';
    try {
      const productos = await dbService.query(query);
      return productos;
    } catch (err) {
      throw err;
    }
  }

  static async buscarPorId(id) {
    const query = 'SELECT * FROM producto WHERE idProducto = ?';
    try {
      const [producto] = await dbService.query(query, [id]);
      return producto;
    } catch (err) {
      throw err;
    }
  }

  static async buscarPorProducto(producto) {
    const query = 'SELECT * FROM producto WHERE articulo LIKE ?';
    try {
      const prod = await dbService.query(query, [`%${producto}%`]);
      return prod;
    } catch (err) {
      throw err;
    }
  }

  static async crearProducto(articulo) {
    const query = 'INSERT INTO producto (articulo) VALUES (?)';
    try {
      const result = await dbService.query(query, [articulo]);
      return result;
    } catch (err) {
      throw err;
    }
  }

  static async modificarProducto(id, articulo) {
    const query = 'UPDATE producto SET articulo = ? WHERE idProducto = ?';
    try {
      const result = await dbService.query(query, [articulo, id]);
      return result;
    } catch (err) {
      throw err;
    }
  }

  static async eliminarProducto(id) {
    const query = 'DELETE FROM producto WHERE idProducto = ?';
    try {
      const result = await dbService.query(query, [id]);
      return result;
    } catch (err) {
      throw err;
    }
  }
}

module.exports = modeloProducto;

const productModels = require("../models/productModels");
const db = require("../config/db")

const uploadProduct = async (req, res) => {
  try {
    const { productName, productPrice, size, Desc, category } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: "Gambar wajib diisi" });
    }

    const imageProduct = req.file.path; // ✅ URL dari Cloudinary
    console.log("📦 Data produk:", req.body);
    console.log("🖼️ File upload:", req.file);

    const existingProduct = await productModels.findByName(productName);
    if (existingProduct) {
      return res.status(400).json({ message: "Product sudah ada" });
    }

    await productModels.create(productName, productPrice, size, Desc, imageProduct, category);

    res.json({ message: "Product berhasil dibuat" });
  } catch (error) {
    console.error("❌ Error saat upload product:", error);
    return res.status(500).json({ message: "Product gagal", error: error.message });
  }
};

const getAllProduct = async (req, res) => {
  try {
    const products = await productModels.getAll();
    res.json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Gagal mengambil data produk" });
  }
};

const deleteProduct = async ( req, res) =>{
  try {
    const {productName} = req.body
    const sql = "DELETE FROM product_db WHERE productName = ?";
    const [result] = await db.query(sql, [productName]);

     if (result.affectedRows === 0) {
      return res.status(404).json({ message: "product tidak ditemukan" });
    }

    res.status(200).json({ message: "✅ product berhasil dihapus" });

  } catch (error) {
    console.error("❌ Error deleteProduct:", error);
    res.status(500).json({ message: "Gagal menghapus product", error: error.message });
  }
}

module.exports = { uploadProduct, getAllProduct, deleteProduct };

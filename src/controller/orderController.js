const db = require("../config/db");
const snap = require("../config/midtrans");

// CREATE ORDER
const createOrder = async (req, res) => {
  try {
    const { IDuser } = req.params;
    const { userName, items } = req.body;

    // Pastikan items valid
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "Item order tidak boleh kosong" });
    }

    // Hitung totalPrice dari items
    const totalPrice = items.reduce(
      (sum, item) => sum + Number(item.productPrice) * Number(item.quantity),
      0
    );

    // Simpan ke database
    const sql =
      "INSERT INTO order_db (userName, items, totalPrice, status, createdAt, IDuser) VALUES (?, ?, ?, ?, NOW(), ?)";
    await db.query(sql, [
      userName,
      JSON.stringify(items),
      totalPrice,
      "pending",
      IDuser,
    ]);

    // Konfigurasi Midtrans
    const itemDetails = items.map((item) => ({
      id: item.id ? String(item.id) : item.productName,
      name: item.productName,               // wajib
      price: Number(item.productPrice) || 0,     // wajib number
      quantity: Number(item.quantity) || 1,      // wajib number
    }));

    const parameter = {
      transaction_details: {
        order_id: `ORDER-${IDuser}-${Date.now()}`,
        gross_amount: totalPrice,
      },
      customer_details: { first_name: userName },
      item_details: itemDetails,
      enabled_payments: ["bca_va", "bni_va", "bri_va", "gopay"],
    };

    const transaction = await snap.createTransaction(parameter);

    res.json({
      message: "✅ Transaksi berhasil dibuat",
      token: transaction.token,
      redirect_url: transaction.redirect_url,
    });
  } catch (err) {
    console.error("❌ Error createOrder:", err);
    res.status(400).json({ message: "Gagal membuat order", error: err.message });
  }
};


// GET ALL ORDER
const getAllOrder = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM order_db ORDER BY createdAt DESC");
    res.status(200).json(rows);
  } catch (err) {
    console.error("❌ Error getAllOrder:", err);
    res.status(400).json({ message: "Gagal mengambil data order" });
  }
};

// UPDATE STATUS
const updateOrderStatus = async (req, res) => {
  try {
    const { IDuser } = req.params
    const { status } = req.body
    const sql = "UPDATE order_db SET status = ? WHERE IDuser = ?";
    await db.query(sql, [status, IDuser]);
    res.status(200).json({ message: "✅ Status order berhasil diperbarui" });
  } catch (err) {
    console.error("❌ Error updateOrderStatus:", err);
    res.status(400).json({ message: "Gagal mengupdate status order" });
  }
};

const getOrderByUser = async ( req, res) =>{
  try {
    const { IDuser} = req.params

    const sql = "SELECT * FROM order_db WHERE IDuser = ? ORDER BY creadAt DESC"
    const { rows } =  await db.query(sql, [ IDuser])



    if(rows.length === 0){
      return res.status(400).json({ message: " Order tidak ditemukan"})
    }

    res.status(200).json(rows)
  } catch (error) {
    return res.status(400).json({ message: "order gagal dimuat"})
    
  }
}

// DELETE ORDER
const deleteOrder = async (req, res) => {
  try {
    const { orderId } = req.params;
    const sql = "DELETE FROM order_db WHERE orderId = ?";
    const [result] = await db.query(sql, [orderId]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Order tidak ditemukan" });
    }

    res.status(200).json({ message: "✅ Order berhasil dihapus" });
  } catch (error) {
    console.error("❌ Error deleteOrder:", error);
    res.status(500).json({ message: "Gagal menghapus order", error: error.message });
  }
};

module.exports = { createOrder, getAllOrder, updateOrderStatus, deleteOrder, getOrderByUser };

const userModel = require("../models/userModels")


const getUserbyEmail = async ( req, res) =>{
    try {
        const { email } = req.query;
        const user  = await userModel.findByEmail(email)

        if(!user) {
            return res.status(400).json({ message: " user tidak ditemukan"})

        }


        const  { password, ...safeUser} = user
        
        res.json(safeUser)
    } catch (error) {
        console.log("error")
    }
}

const getAllUser = async (req, res) => {
  try {
    const includeAdmin = req.query.includeAdmin === "true"; // ?includeAdmin=true
    const users = await userModel.getAllUser(includeAdmin);
    res.json(users);
  } catch (error) {
    console.error("❌ Gagal mengambil data pengguna:", error);
    res.status(500).json({ message: "Gagal mengambil data pengguna" });
  }
};


module.exports = { getUserbyEmail, getAllUser}
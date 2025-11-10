const brcypt = require('bcryptjs')
const jwt = require("jsonwebtoken")
const userModels = require("../models/userModels") 
const db = require('../config/db')





const signup = async (req, res) =>{
    try {
        const { name, email, password , role} = req.body

        const existingUser = await userModels.findByEmail(email)
        if(existingUser){
            return res.status(400).json({ message : "Email sudah terdaftar"})
        }

        const hashPassword =  brcypt.hashSync(password, 10)
        await userModels.create( name, email, hashPassword, role || "user")
        
        res.json({ message : "akun berhasil dibuat"})
    } catch (error) {
        
    }
       
}


const signin = async (req, res) =>{
 try {
    const { email, password} = req.body


    const user = await userModels.findByEmail(email)
    if(!user) return res.status(401).json({message: "email tidak ditemukan"})


    const isValid = brcypt.compareSync(password, user.password)
    if(!isValid) return res.status(401).json({message: "passsowrd salah"})


    const token = jwt.sign(
        {
            id: user.id,
            name : user.name,
            email: user.email,
            role : user.role
        },
        process.env.JWT_SECRET,
        { expiresIn : "1h"}
    )


    res.json({
        message : "login berhasil",
        token
    })
 } catch (error) {
     console.error(error);
    res.status(500).json({ message: "Terjadi kesalahan server" });
 }
    
}



const deleteUserFunction = async ( req, res) =>{
    try {
         const {name} = req.body

         if(!name) {
             return res.status(400).json({ message : "nama wajind iisi"})

         }


         const [result] = await db.query("DELETE FROM users WHERE name  = ?", [name])
         if(result.affectedRows === 0){
             return res.status(404).json({ message: "User tidak ditemukan" });
         }

         return res.json({ message: "User berhasil dihapus" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Terjadi kesalahan server" });
    }
}




module.exports = {signin, signup, deleteUserFunction}
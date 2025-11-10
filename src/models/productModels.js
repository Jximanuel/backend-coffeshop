const db = require("../config/db")


const productModels = {
    create : async ( productName, productPrice, size, Desc, imageProduct, category) =>{
        const sql = "INSERT INTO product_db (productName, productPrice, size, `Desc`, imageProduct, category) VALUES (?, ?, ?, ?, ?, ?)"

        
        

        const result =  await db.query(sql, [productName, productPrice, size, Desc, imageProduct, category])
        return result
    },


    deletProduct : async (productName) =>{
        const sql = "DELETE  FROM product_db WHERE productName = ?"

        const [result] = await db.query(sql, [productName])
        return result.affectedRows
    },

    findByName: async (productName) => {
    const sql = "SELECT * FROM product_db WHERE productName = ?";
    const [rows] = await db.query(sql, [productName]);
    return rows.length > 0 ? rows[0] : null;
},

getAll : async () =>{
    const sql = "SELECT * FROM product_db"
    const  [ rows] = await db.query(sql)
    return rows
}

}


module.exports = productModels

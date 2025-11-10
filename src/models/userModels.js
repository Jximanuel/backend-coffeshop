const db = require("../config/db")

const UserModels = {
    create : async (name, email, password,role) => {
        const sql = "INSERT INTO users(name, email, password, role ) VALUES(?, ?, ?, ? )"

        const result =  await db.query(sql, [name, email, password, role])
        return result
    },


    findByEmail : async (email) => {
        const sql = "SELECT * FROM users WHERE email = ?"

        const [rows] = await db.query(sql, [email])
        return rows[0]
    },

    deleteUser : async (name) =>{
        const sql = "DELETE FROM users WHERE name = ?"

        const [result] = await db.query(sql, [name])
        return result.affectedRows
    },

    getAllUser: async (includeAdmin = true) => {
        let sql = "SELECT * FROM users";
        if (!includeAdmin) {
            sql += " WHERE role != 'admin'";
        }

        const [rows] = await db.query(sql);
        return rows;
    }

}


module.exports = UserModels
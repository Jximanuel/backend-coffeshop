const cloudinary = require("cloudinary").v2;
require("dotenv").config();

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,      // ✅ huruf kecil
  api_secret: process.env.SECRET_API // ✅ huruf kecil
});

module.exports = cloudinary;

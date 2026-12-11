const { CloudinaryStorage } = require('multer-storage-cloudinary');
const cloudinary = require('./cloudinary');

const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'blogify',
        allowed_formats: ['jpg', 'jpeg', 'png', 'webp']
    }
});

module.exports = storage;
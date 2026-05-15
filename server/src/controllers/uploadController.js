import { uploadImageToCloudinary } from '../services/storage.service.js';

export async function uploadImageHandler(req, res, next) {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded.' });
    }

    const result = await uploadImageToCloudinary(req.file.buffer, req.file.originalname);
    res.json({ data: { url: result.secure_url, publicId: result.public_id } });
  } catch (error) {
    next(error);
  }
}

import { v2 as cloudinary } from 'cloudinary';
import streamifier from 'streamifier';

const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;

if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
  throw new Error('Cloudinary configuration is missing. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET.');
}

cloudinary.config({
  cloud_name: CLOUDINARY_CLOUD_NAME,
  api_key: CLOUDINARY_API_KEY,
  api_secret: CLOUDINARY_API_SECRET,
});

export function uploadImageToCloudinary(buffer, filename) {
  return new Promise((resolve, reject) => {
    const publicId = `ummah_sunnah/${filename.replace(/\.[^/.]+$/, '')}-${Date.now()}`;
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: 'ummah_sunnah',
        public_id: publicId,
        resource_type: 'image',
        quality: 'auto',
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );

    streamifier.createReadStream(buffer).pipe(uploadStream);
  });
}

import { useState } from 'react';
import uploadService from '../../services/uploadService';

export default function ImageUpload({ value, onChange }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setError('');
    setUploading(true);

    try {
      const uploaded = await uploadService.uploadImage(file);
      if (uploaded?.url) {
        onChange(uploaded.url);
      } else {
        setError('Upload completed but did not return an image URL.');
      }
    } catch (err) {
      setError(err?.response?.data?.message || err.message || 'Image upload failed.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-3">
      <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Cover image URL or upload a file"
          className="rounded-3xl border border-zinc-200 px-4 py-3 outline-none"
        />
        <label className="inline-flex items-center justify-center rounded-3xl bg-secondary px-5 py-3 text-sm font-semibold text-white transition hover:bg-secondary/90 cursor-pointer">
          {uploading ? 'Uploading…' : 'Upload'}
          <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
        </label>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}

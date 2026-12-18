import { useRef, useState, type FormEvent } from 'react';
import { ImagePlus, Upload, X } from 'lucide-react';
import type { AcademyPhoto, GalleryCategory } from '../types';

interface PhotoUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpload: (photo: AcademyPhoto) => void;
}

const uploadCategories: Exclude<GalleryCategory, 'All'>[] = [
  'Academy & Pitch',
  'Squads & Tournaments',
  'Scouting & Players',
  'Leadership',
];

function compressImageFile(
  file: File
): Promise<{ dataUrl: string; aspect: AcademyPhoto['aspect'] }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read selected image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.onload = () => {
        const maxDim = 1280;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const scale = maxDim / Math.max(width, height);
          width = Math.round(width * scale);
          height = Math.round(height * scale);
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas context unavailable.'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);

        const aspect: AcademyPhoto['aspect'] =
          Math.abs(width - height) <= 40
            ? 'square'
            : width > height
            ? 'landscape'
            : 'portrait';

        resolve({
          dataUrl: canvas.toDataURL('image/jpeg', 0.85),
          aspect,
        });
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function PhotoUploadModal({ isOpen, onClose, onUpload }: PhotoUploadModalProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [previewSrc, setPreviewSrc] = useState<string>('');
  const [aspect, setAspect] = useState<AcademyPhoto['aspect']>('landscape');
  const [title, setTitle] = useState('');
  const [category, setCategory] =
    useState<Exclude<GalleryCategory, 'All'>>('Scouting & Players');
  const [caption, setCaption] = useState('');
  const [error, setError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const resetForm = () => {
    setPreviewSrc('');
    setAspect('landscape');
    setTitle('');
    setCategory('Scouting & Players');
    setCaption('');
    setError('');
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleFileChange = async (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file (JPG, PNG, or WebP).');
      return;
    }

    setError('');
    setIsProcessing(true);
    try {
      const result = await compressImageFile(file);
      setPreviewSrc(result.dataUrl);
      setAspect(result.aspect);
      if (!title.trim()) {
        const cleanName = file.name
          .replace(/\.[^/.]+$/, '')
          .replace(/[-_]+/g, ' ')
          .trim();
        setTitle(cleanName || 'Academy Photo');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to process image.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!previewSrc) {
      setError('Please choose a photo to upload.');
      return;
    }
    if (!title.trim()) {
      setError('Please enter a title for the photo.');
      return;
    }

    onUpload({
      id: `upload-${Date.now()}`,
      src: previewSrc,
      title: title.trim(),
      category,
      caption: caption.trim() || 'Uploaded to TM Football Academy gallery.',
      aspect,
      isUserUploaded: true,
    });
    handleClose();
  };

  return (
    <div
      id="photo-upload-dialog"
      role="dialog"
      aria-modal="true"
      aria-label="Upload Academy Photo"
      className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/85 p-4 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl border border-neutral-800 bg-neutral-900 p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 mb-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <ImagePlus className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Upload Academy Photo</h3>
              <p className="text-xs text-neutral-400">
                Add matchday, training, or player photos to the gallery
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="rounded-lg p-1.5 text-neutral-400 hover:bg-neutral-800 hover:text-white transition-colors cursor-pointer"
            aria-label="Close upload dialog"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* File Dropzone / Picker */}
          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleFileChange(e.target.files?.[0])}
            />
            {previewSrc ? (
              <div className="relative overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950">
                <img
                  src={previewSrc}
                  alt="Selected upload preview"
                  className="max-h-52 w-full object-contain"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute bottom-2.5 right-2.5 rounded-lg border border-neutral-700 bg-neutral-950/85 px-3 py-1.5 text-xs font-semibold text-white hover:border-emerald-500 cursor-pointer"
                >
                  Change Photo
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  handleFileChange(e.dataTransfer.files?.[0]);
                }}
                className="flex w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-neutral-700 bg-neutral-950/60 px-4 py-8 text-center transition-colors hover:border-emerald-500/60 hover:bg-neutral-950 cursor-pointer"
              >
                <Upload className="h-7 w-7 text-emerald-400" />
                <span className="text-sm font-semibold text-white">
                  {isProcessing ? 'Optimizing photo...' : 'Click or drag & drop a photo'}
                </span>
                <span className="text-xs text-neutral-400">
                  JPG, PNG, or WebP • Automatically optimized for web
                </span>
              </button>
            )}
          </div>

          {/* Title */}
          <div>
            <label htmlFor="upload-photo-title" className="block text-xs font-semibold text-neutral-300 mb-1.5">
              Photo Title
            </label>
            <input
              id="upload-photo-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., U-17 Training Session — Barnawa"
              className="w-full rounded-xl border border-neutral-700 bg-neutral-950 px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:border-emerald-500 focus:outline-none"
            />
          </div>

          {/* Category */}
          <div>
            <label htmlFor="upload-photo-category" className="block text-xs font-semibold text-neutral-300 mb-1.5">
              Category
            </label>
            <select
              id="upload-photo-category"
              value={category}
              onChange={(e) =>
                setCategory(e.target.value as Exclude<GalleryCategory, 'All'>)
              }
              className="w-full rounded-xl border border-neutral-700 bg-neutral-950 px-3.5 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
            >
              {uploadCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Caption */}
          <div>
            <label htmlFor="upload-photo-caption" className="block text-xs font-semibold text-neutral-300 mb-1.5">
              Caption (Optional)
            </label>
            <textarea
              id="upload-photo-caption"
              rows={2}
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Brief note about the players, tournament, or session..."
              className="w-full rounded-xl border border-neutral-700 bg-neutral-950 px-3.5 py-2 text-sm text-white placeholder:text-neutral-500 focus:border-emerald-500 focus:outline-none resize-none"
            />
          </div>

          {error && (
            <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
              {error}
            </p>
          )}

          <p className="text-[11px] leading-relaxed text-neutral-400">
            Note: Browser-uploaded photos are saved locally in your browser for instant previewing.
          </p>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="rounded-xl border border-neutral-700 px-4 py-2 text-sm font-semibold text-neutral-300 hover:bg-neutral-800 hover:text-white cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isProcessing}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2 text-sm font-semibold text-neutral-950 hover:bg-emerald-400 disabled:opacity-50 cursor-pointer"
            >
              <Upload className="h-4 w-4" />
              <span>Add to Gallery</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

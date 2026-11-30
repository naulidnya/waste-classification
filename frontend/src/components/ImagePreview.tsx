
interface ImagePreviewProps {
  file: File;
  onRemove: () => void;
}

function ImagePreview({ file, onRemove }: ImagePreviewProps) {
  const imageUrl = URL.createObjectURL(file);

  return (
    <div className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-bold text-gray-800">Image Preview</h3>

        <button
          onClick={onRemove}
          className="text-sm font-semibold text-red-500 transition hover:text-red-700"
        >
          Remove ✕
        </button>
      </div>

      <img
        src={imageUrl}
        alt="Waste preview"
        className="mx-auto max-h-80 w-full rounded-xl bg-gray-50 object-contain"
      />

      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="truncate text-sm font-medium text-gray-700">
          {file.name}
        </p>

        <span className="shrink-0 text-xs text-gray-400">
          {(file.size / (1024 * 1024)).toFixed(2)} MB
        </span>
      </div>
    </div>
  );
}

export default ImagePreview;

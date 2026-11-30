
import { useState } from "react";
import ImageUpload from "./ImageUpload";
import CameraCapture from "./cameraCapture";

interface ImageInputProps {
  onImageSelect: (file: File) => void;
}

function ImageInput({ onImageSelect }: ImageInputProps) {
  const [activeTab, setActiveTab] = useState<"upload" | "camera">("upload");

  return (
    <div>
      <h3 className="mb-4 text-lg font-bold text-gray-900">
        Choose Image Input Method
      </h3>

      <div className="mb-6 grid grid-cols-2 gap-3">
        <button
          onClick={() => setActiveTab("upload")}
          className={`rounded-xl border p-4 text-sm font-semibold transition ${
            activeTab === "upload"
              ? "border-emerald-500 bg-emerald-50 text-emerald-700"
              : "border-gray-200 bg-white text-gray-500"
          }`}
        >
          📁 Upload Image
        </button>

        <button
          onClick={() => setActiveTab("camera")}
          className={`rounded-xl border p-4 text-sm font-semibold transition ${
            activeTab === "camera"
              ? "border-emerald-500 bg-emerald-50 text-emerald-700"
              : "border-gray-200 bg-white text-gray-500"
          }`}
        >
          📷 Use Camera
        </button>
      </div>

      {activeTab === "upload" ? (
        <ImageUpload onImageSelect={onImageSelect} />
      ) : (
        <CameraCapture onCapture={onImageSelect} />
      )}
    </div>
  );
}

export default ImageInput;

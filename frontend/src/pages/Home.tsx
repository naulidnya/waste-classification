import Navbar from "../components/Navbar";
import { useState } from "react";
import ImageInput from "../components/imageInput";
import ImagePreview from "../components/ImagePreview";
import { predictImage } from "../services/predictionService";
import type { PredictResponse } from "../types/prediction";
import ModelComparison from "../components/ModelComparison";
import WasteCategories from "../components/wasteCategories";
import ConfusionMatrix from "../components/confusionMatrix";
import TrainingCurves from "../components/trainingCurves";
import PredictionHistory from "../components/predictionHistory";
import CameraCapture from "../components/cameraCapture";

function Home() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [prediction, setPrediction] = useState<PredictResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleClassify = async () => {
    if (!selectedImage) return;

    setIsLoading(true);
    setError("");
    setPrediction(null);

    try {
      const result = await predictImage(selectedImage);
      setPrediction(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Prediction failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fcf9]">
      <Navbar />

      {/* Hero Section */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700">
            <span>♻</span>
            Waste Classification
          </div>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-gray-900 md:text-6xl">
            Make Waste
            <span className="block text-emerald-600">Sorting Smarter</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-gray-600">
            Identify and classify waste materials using computer vision
            technology. Discover a smarter way to support sustainable waste
            management.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#classifier"
              className="rounded-xl bg-emerald-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-emerald-200 transition hover:-translate-y-1 hover:bg-emerald-700"
            >
              Classify Waste →
            </a>

            <a
              href="#about"
              className="rounded-xl border border-gray-200 bg-white px-7 py-3.5 font-semibold text-gray-700 transition hover:border-emerald-500 hover:text-emerald-700"
            >
              Learn More
            </a>
          </div>

          <div className="mt-12 flex gap-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">13</h3>
              <p className="text-sm text-gray-500">Waste Classes</p>
            </div>

            <div className="h-12 w-px bg-gray-200" />

            <div>
              <h3 className="text-2xl font-bold text-gray-900">2</h3>
              <p className="text-sm text-gray-500">Models</p>
            </div>

            <div className="h-12 w-px bg-gray-200" />

            <div>
              <h3 className="text-2xl font-bold text-gray-900">High</h3>
              <p className="text-sm text-gray-500">Accuracy</p>
            </div>
          </div>
        </div>

        {/* Hero Illustration */}
        <div className="relative">
          <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-emerald-100 blur-2xl" />
          <div className="absolute -bottom-5 -left-5 h-32 w-32 rounded-full bg-green-100 blur-2xl" />

          <div className="relative rounded-[2rem] border border-emerald-100 bg-white p-6 shadow-xl shadow-emerald-100/50 md:p-10">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Smart Recognition
                </p>
                <h3 className="text-xl font-bold text-gray-900">
                  Waste Detection
                </h3>
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                WasteClassify
              </span>
            </div>

            <div className="flex aspect-square items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-50 to-green-100">
              <div className="text-center">
                <div className="text-8xl">♻️</div>
                <p className="mt-5 font-semibold text-emerald-800">
                  Smart Waste Classification
                </p>
                <p className="mt-2 text-sm text-emerald-700">
                  Identify. Classify. Recycle.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="px-6 py-20">
        <div className="mx-auto max-w-7xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-emerald-600">
            About The Technology
          </span>

          <h2 className="mt-3 text-3xl font-bold text-gray-900">
            Two Models. One Smart Solution.
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-gray-100 bg-white p-8 text-left shadow-sm">
              <div className="text-3xl">🧠</div>
              <h3 className="mt-5 text-xl font-bold text-gray-900">
                EfficientNet-B0
              </h3>
              <p className="mt-3 leading-7 text-gray-500">
                A deep learning model that utilizes CNN to extract visual
                features and classify waste images into 13 predefined
                categories.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-8 text-left shadow-sm">
              <div className="text-3xl">🔬</div>
              <h3 className="mt-5 text-xl font-bold text-gray-900">
                EfficientNet-B0 + GLCM
              </h3>
              <p className="mt-3 leading-7 text-gray-500">
                Combines deep visual feature extraction from EfficientNet-B0
                with texture analysis using Gray-Level Co-occurrence Matrix
                (GLCM) to support waste image classification.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Waste Categories */}
      <WasteCategories />

      {/* Model Evaluation */}
      <ConfusionMatrix />

      {/* Training Performance */}
      <TrainingCurves />

      {/* Classifier Section */}
      <section id="classifier" className="bg-white px-6 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-emerald-600">
            Waste Classification
          </span>

          <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
            Start Classifying Your Waste
          </h2>

          <p className="mt-4 leading-7 text-gray-500">
            Upload an image of waste material and let our AI models identify its
            category.
          </p>

          <div className="mt-10 rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm md:p-10">
            {selectedImage ? (
              <div className="space-y-6">
                <ImagePreview
                  file={selectedImage}
                  onRemove={() => setSelectedImage(null)}
                />

                <button
                  onClick={() => setSelectedImage(null)}
                  className="w-full rounded-xl border border-gray-200 py-3 font-semibold text-gray-700 transition hover:bg-gray-50"
                >
                  Choose Another Image
                </button>

                <button
                  onClick={handleClassify}
                  disabled={isLoading}
                  className="w-full rounded-xl bg-emerald-600 py-3 font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-gray-400"
                >
                  {isLoading ? "Classifying..." : "Classify Waste"}
                </button>

                {error && (
                  <p className="rounded-xl bg-red-50 p-4 text-sm text-red-600">
                    {error}
                  </p>
                )}

                {prediction && <ModelComparison prediction={prediction} />}
              </div>
            ) : (
              <ImageInput
                onImageSelect={(file) => {
                  setSelectedImage(file);
                  setPrediction(null);
                  setError("");
                }}
              />
            )}
          </div>
        </div>
      </section>

      {/* Prediction History */}
      <PredictionHistory
        latestPrediction={prediction}
        latestFile={selectedImage}
      />

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-white px-6 py-8 text-center">
        <p className="text-sm text-gray-500">
          © 2026 Waste Classification System. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default Home;

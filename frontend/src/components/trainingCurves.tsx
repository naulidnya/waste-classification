
import { useState } from "react";

const models = [
  {
    id: "EfficientNet-B0",
    name: "EfficientNet-B0",
    image: "/images/evaluation/trainingCurves/curve_efficientnetb0_epoch25_sample1500_glcmDenseUnitnone_glcmLevelnone.png",
  },
  {
    id: "EfficientNet-B0_glcm",
    name: "EfficientNet-B0 + GLCM",
    image: "/images/evaluation/trainingCurves/curve_efficientnetb0_glcm_epoch25_sample1500_glcmDenseUnit32_glcmLevel32.png",
  },
];

function TrainingCurves() {
  const [selectedModel, setSelectedModel] = useState("EfficientNet-B0");
  const currentModel = models.find(
    (model) => model.id === selectedModel
  )!;

  return (
    <section className="bg-[#f8fcf9] px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-emerald-600">
            Training Performance
          </span>
          <h2 className="mt-3 text-3xl font-bold text-gray-900">
            Accuracy & Loss Curves
          </h2>
          <p className="mt-4 text-gray-500">
            Visualize training and validation performance.
          </p>
        </div>

        <div className="mt-10 flex justify-center gap-3">
          {models.map((model) => (
            <button
              key={model.id}
              onClick={() => setSelectedModel(model.id)}
              className={`rounded-xl px-5 py-3 text-sm font-semibold transition ${
                selectedModel === model.id
                  ? "bg-emerald-600 text-white"
                  : "border border-gray-200 bg-white text-gray-600 hover:border-emerald-500"
              }`}
            >
              {model.name}
            </button>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm md:p-8">
          <h3 className="mb-5 text-center font-bold text-gray-800">
            {currentModel.name}
          </h3>
          <img
            src={currentModel.image}
            alt={`${currentModel.name} accuracy and loss curves`}
            className="mx-auto h-auto w-full object-contain"
          />
        </div>
      </div>
    </section>
  );
}

export default TrainingCurves;

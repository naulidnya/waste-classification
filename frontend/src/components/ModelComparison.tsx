
import type { PredictResponse } from "../types/prediction";
import PredictionResult from "./PredictionResult";

interface ModelComparisonProps {
  prediction: PredictResponse;
}

function ModelComparison({ prediction }: ModelComparisonProps) {
  const samePrediction =
    prediction.without_glcm.predicted_class ===
    prediction.with_glcm.predicted_class;

  return (
    <div className="mt-8">
      <h3 className="mb-5 text-center text-xl font-bold text-gray-900">
        Model Comparison
      </h3>

      <div className="grid gap-5 md:grid-cols-2">
        <PredictionResult
          title="EfficientNet-B0"
          result={prediction.without_glcm}
        />

        <PredictionResult
          title="EfficientNet-B0 + GLCM"
          result={prediction.with_glcm}
        />
      </div>

      <div className="mt-5 rounded-xl bg-emerald-50 p-4 text-center">
        <p className="text-sm font-medium text-emerald-800">
          {samePrediction
            ? `Both models predicted ${prediction.without_glcm.predicted_class}.`
            : "The models predicted different waste categories."}
        </p>
      </div>
    </div>
  );
}

export default ModelComparison;

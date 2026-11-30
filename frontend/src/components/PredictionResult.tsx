
import type { ModelPrediction } from "../types/prediction";

interface PredictionResultProps {
  title: string;
  result: ModelPrediction;
}

function PredictionResult({ title, result }: PredictionResultProps) {
  return (
    <div className="rounded-2xl border border-emerald-100 bg-white p-5">
      <p className="text-sm font-medium text-gray-500">{title}</p>

      <h3 className="mt-2 text-2xl font-bold text-emerald-700">
        {result.predicted_class}
      </h3>

      <p className="mt-1 text-sm text-gray-600">
        Confidence: {(result.confidence * 100).toFixed(2)}%
      </p>

      <div className="mt-4 h-2 overflow-hidden rounded-full bg-gray-100">
        <div
          className="h-full rounded-full bg-emerald-500"
          style={{ width: `${result.confidence * 100}%` }}
        />
      </div>

      <div className="mt-5">
        <h4 className="mb-3 text-sm font-semibold text-gray-700">
          Top 3 Predictions
        </h4>

        <div className="space-y-3">
          {result.top_3.map((item, index) => (
            <div
              key={item.class}
              className="flex items-center justify-between text-sm"
            >
              <span className="text-gray-600">
                {index + 1}. {item.class}
              </span>
              <span className="font-semibold text-gray-800">
                {(item.confidence * 100).toFixed(2)}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PredictionResult;


import { useEffect, useState } from "react";
import type { PredictResponse } from "../types/prediction";

interface HistoryItem {
  id: string;
  fileName: string;
  date: string;
  withoutGlcm: {
    predicted_class: string;
    confidence: number;
  };
  withGlcm: {
    predicted_class: string;
    confidence: number;
  };
}

interface PredictionHistoryProps {
  latestPrediction: PredictResponse | null;
  latestFile: File | null;
}

const STORAGE_KEY = "waste-classification-history";

function PredictionHistory({
  latestPrediction,
  latestFile,
}: PredictionHistoryProps) {
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setHistory(JSON.parse(saved));
    } catch {
      setHistory([]);
    }
  }, []);

  useEffect(() => {
    if (!latestPrediction || !latestFile) return;

    const item: HistoryItem = {
      id: `${Date.now()}-${latestFile.name}`,
      fileName: latestFile.name,
      date: new Date().toLocaleString(),
      withoutGlcm: {
        predicted_class: latestPrediction.without_glcm.predicted_class,
        confidence: latestPrediction.without_glcm.confidence,
      },
      withGlcm: {
        predicted_class: latestPrediction.with_glcm.predicted_class,
        confidence: latestPrediction.with_glcm.confidence,
      },
    };

    setHistory((previous) => {
      const updated = [item, ...previous].slice(0, 20);

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Keep the current session history if storage is unavailable.
      }

      return updated;
    });
  }, [latestPrediction, latestFile]);

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <section id="history" className="bg-white px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-emerald-600">
              Recent Activity
            </span>
            <h2 className="mt-3 text-3xl font-bold text-gray-900">
              Prediction History
            </h2>
          </div>

          {history.length > 0 && (
            <button
              onClick={clearHistory}
              className="rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-500 hover:bg-red-50"
            >
              Clear History
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-gray-200 p-10 text-center text-gray-500">
            No prediction history yet. Start classifying waste images!
          </div>
        ) : (
          <div className="mt-8 space-y-4">
            {history.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-gray-100 p-5 shadow-sm"
              >
                <div className="flex flex-wrap justify-between gap-2">
                  <h3 className="font-bold text-gray-800">
                    {item.fileName}
                  </h3>
                  <span className="text-xs text-gray-400">{item.date}</span>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl bg-emerald-50 p-4">
                    <p className="text-xs text-gray-500">EfficientNet-B0</p>
                    <p className="mt-1 font-bold text-emerald-700">
                      {item.withoutGlcm.predicted_class}
                    </p>
                    <p className="text-sm text-gray-600">
                      {(item.withoutGlcm.confidence * 100).toFixed(2)}%
                    </p>
                  </div>

                  <div className="rounded-xl bg-emerald-50 p-4">
                    <p className="text-xs text-gray-500">EfficientNet-B0 + GLCM</p>
                    <p className="mt-1 font-bold text-emerald-700">
                      {item.withGlcm.predicted_class}
                    </p>
                    <p className="text-sm text-gray-600">
                      {(item.withGlcm.confidence * 100).toFixed(2)}%
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default PredictionHistory;


import type { PredictResponse } from "../types/prediction";

const API_URL = import.meta.env.VITE_API_URL;

export async function predictImage(
  image: File
): Promise<PredictResponse> {
  const formData = new FormData();

  formData.append("file", image);

  const response = await fetch(`${API_URL}/api/predict`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || "Prediction failed");
  }

  return response.json();
}

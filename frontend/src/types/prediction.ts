
export interface ClassProbability {
  [className: string]: number;
}

export interface TopPrediction {
  class: string;
  confidence: number;
}

export interface ModelPrediction {
  predicted_class: string;
  confidence: number;
  probabilities: ClassProbability;
  top_3: TopPrediction[];
}

export interface PredictResponse {
  without_glcm: ModelPrediction;
  with_glcm: ModelPrediction;
}

export type Shape = 'triangle' | 'square' | 'circle' | 'rectangle' | 'star' | 'unknown';

export interface ShapeDetectionResult {
  shape: Shape;
  confidence: number;
}
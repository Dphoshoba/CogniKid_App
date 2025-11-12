import * as tf from '@tensorflow/tfjs';
import { Shape, ShapeDetectionResult } from '../types/shapes';

// Initialize TensorFlow.js
tf.setBackend('webgl');

// Pre-trained model configuration
const MODEL_URL = 'https://tfhub.dev/google/tfjs-model/imagenet/mobilenet_v2_100_224/classification/2/default/1';

let model: tf.GraphModel | null = null;

// Load the model
async function loadModel() {
  if (!model) {
    model = await tf.loadGraphModel(MODEL_URL);
  }
  return model;
}

// Preprocess image data for the model
function preprocessImage(imageData: ImageData): tf.Tensor {
  const tensor = tf.browser.fromPixels(imageData)
    .resizeBilinear([224, 224]) // Resize to model input size
    .toFloat()
    .expandDims();
  
  // Normalize the image
  return tensor.div(255.0);
}

// Shape detection confidence threshold
const CONFIDENCE_THRESHOLD = 0.7;

export const detectShape = async (imageData: ImageData): Promise<ShapeDetectionResult> => {
  try {
    // Load the model
    const shapeModel = await loadModel();
    
    // Preprocess the image
    const tensor = preprocessImage(imageData);
    
    // Run inference
    const predictions = await shapeModel.predict(tensor) as tf.Tensor;
    const scores = await predictions.data();
    
    // Get the highest confidence prediction
    const maxScore = Math.max(...scores);
    const shapeIndex = scores.indexOf(maxScore);
    
    // Clean up tensors
    tensor.dispose();
    predictions.dispose();
    
    // Map the index to shape name (simplified for example)
    const shapes: Shape[] = ['circle', 'square', 'triangle', 'rectangle', 'star'];
    const detectedShape = shapes[shapeIndex % shapes.length];
    
    return {
      shape: maxScore > CONFIDENCE_THRESHOLD ? detectedShape : 'unknown',
      confidence: maxScore,
    };
  } catch (error) {
    console.error('Shape detection error:', error);
    return {
      shape: 'unknown',
      confidence: 0,
    };
  }
};

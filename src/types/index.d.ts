declare module 'react-native-camera' {
  import { Component } from 'react';
  import { ViewProps } from 'react-native';

  export interface Constants {
    Type: {
      back: string;
      front: string;
    };
  }

  export interface CameraProps extends ViewProps {
    type?: string;
    onBarCodeRead?: ((event: any) => void) | null;
  }

  export class Camera extends Component<CameraProps> {
    static Constants: Constants;
  }
}

declare module '@tensorflow/tfjs-react-native' {
  export function bundleResourceIO(modelJSON: any, modelWeights: any): any;
}

declare module '*.png' {
  const value: any;
  export = value;
} 
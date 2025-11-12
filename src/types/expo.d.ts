declare module 'expo-camera' {
  export const Camera: React.ComponentType<any>;
  export namespace Camera {
    interface PhotoFile {
      uri: string;
      width: number;
      height: number;
      base64?: string;
    }
  }
}

declare module 'expo-av' {
  export const Audio: {
    Sound: any;
    Recording: any;
    requestPermissionsAsync: () => Promise<{ status: string }>;
    setAudioModeAsync: (options: {
      allowsRecordingIOS?: boolean;
      playsInSilentModeIOS?: boolean;
      [key: string]: any;
    }) => Promise<void>;
    RecordingOptionsPresets: {
      HIGH_QUALITY: any;
      LOW_QUALITY: any;
    };
  };
}

declare module 'expo-speech' {
  const Speech: {
    speak: (text: string, options?: any) => void;
    stop: () => void;
    isSpeaking: () => Promise<boolean>;
  };
  export default Speech;
}

declare module 'expo-image-manipulator' {
  export const manipulateAsync: (uri: string, actions: any[], options?: any) => Promise<{ uri: string }>;
  export const SaveFormat: {
    JPEG: 'jpeg';
    PNG: 'png';
  };
} 
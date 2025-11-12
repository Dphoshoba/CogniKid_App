/**
 * Utility to handle image loading, especially for PNG files with .svg extension
 * Creates blob URLs with correct MIME types for proper browser display
 */
import { debugLog } from './logger';

export interface ImageLoadResult {
  url: string;
  isBlob: boolean;
  originalPath: string;
}

const ensureLeadingSlash = (value: string) => (value.startsWith('/') ? value : `/${value}`);

const encodePathSegments = (input: string) =>
  input
    .split('/')
    .map(segment => (segment === '' ? '' : encodeURIComponent(segment)))
    .join('/');

const joinBaseAndPath = (base: string, path: string) => {
  if (!base) return path;
  if (!path) return base;
  if (base.endsWith('/') && path.startsWith('/')) return base + path.slice(1);
  if (!base.endsWith('/') && !path.startsWith('/')) return `${base}/${path}`;
  return base + path;
};

export function getImageCandidatePaths(imagePath: string): string[] {
  const trimmed = imagePath.trim();
  const normalized = ensureLeadingSlash(trimmed).replace(/\/{2,}/g, '/');
  const relative = normalized.replace(/^\//, '');
  const encodedNormalized = encodePathSegments(normalized);
  const encodedRelative = encodePathSegments(relative);

  const origins: string[] = [''];
  if (typeof window !== 'undefined' && window.location?.origin) {
    origins.push(window.location.origin);
  }
  if (process.env.PUBLIC_URL) {
    origins.push(process.env.PUBLIC_URL.replace(/\/$/, ''));
  }

  const rawCandidates = [
    trimmed,
    normalized,
    encodedNormalized,
    relative,
    encodedRelative
  ].filter(Boolean);

  const results: string[] = [];
  const addCandidate = (candidate: string | null | undefined) => {
    if (!candidate) return;
    if (!results.includes(candidate)) {
      results.push(candidate);
    }
  };

  rawCandidates.forEach(addCandidate);
  origins.forEach(origin => {
    rawCandidates.forEach(candidate => {
      addCandidate(joinBaseAndPath(origin, candidate));
    });
  });

  return results;
}

/**
 * Loads an image and returns a URL that can be used in img src.
 * Handles PNG files with .svg extensions by creating blob URLs with correct MIME type.
 */
export async function loadImageAsBlob(imagePath: string): Promise<ImageLoadResult> {
  const candidates = getImageCandidatePaths(imagePath);
  debugLog('loadImageAsBlob: Attempting to load:', imagePath, 'candidates:', candidates);

  for (const pathToTry of candidates) {
    try {
      debugLog('loadImageAsBlob: Trying path:', pathToTry);
      const response = await fetch(pathToTry, {
        mode: 'cors',
        credentials: 'omit'
      });

      debugLog('loadImageAsBlob: Response status:', response.status, 'OK:', response.ok, 'for path:', pathToTry);

      if (response.ok) {
        const blob = await response.blob();
        const blobType = blob.type;
        const blobSize = blob.size;

        debugLog('loadImageAsBlob: Blob loaded successfully:', {
          type: blobType,
          size: blobSize,
          path: pathToTry
        });

        if (
          pathToTry.endsWith('.svg') ||
          blobType === 'image/png' ||
          blobType === 'image/jpeg' ||
          blobType === '' ||
          blobType === 'image/svg+xml'
        ) {
          const arrayBuffer = await blob.arrayBuffer();
          const uint8Array = new Uint8Array(arrayBuffer);

          const isPNG =
            arrayBuffer.byteLength >= 4 &&
            uint8Array[0] === 0x89 &&
            uint8Array[1] === 0x50 &&
            uint8Array[2] === 0x4e &&
            uint8Array[3] === 0x47;

          const isJPEG =
            arrayBuffer.byteLength >= 3 &&
            uint8Array[0] === 0xff &&
            uint8Array[1] === 0xd8 &&
            uint8Array[2] === 0xff;

          debugLog('loadImageAsBlob: File signature check - isPNG:', isPNG, 'isJPEG:', isJPEG);

          if (isPNG) {
            const pngBlob = new Blob([arrayBuffer], { type: 'image/png' });
            const objectUrl = URL.createObjectURL(pngBlob);
            debugLog('loadImageAsBlob: Created PNG blob URL');
            return {
              url: objectUrl,
              isBlob: true,
              originalPath: imagePath
            };
          }

          if (isJPEG) {
            const jpegBlob = new Blob([arrayBuffer], { type: 'image/jpeg' });
            const objectUrl = URL.createObjectURL(jpegBlob);
            debugLog('loadImageAsBlob: Created JPEG blob URL');
            return {
              url: objectUrl,
              isBlob: true,
              originalPath: imagePath
            };
          }
        }

        debugLog('loadImageAsBlob: Using direct path (real SVG or other format):', pathToTry);
        return {
          url: pathToTry,
          isBlob: false,
          originalPath: imagePath
        };
      }
    } catch (error) {
      console.warn('loadImageAsBlob: Failed to load with path:', pathToTry, error);
      continue;
    }
  }

  console.error('loadImageAsBlob: All path variations failed, using fallback:', candidates[0] || imagePath);
  return {
    url: candidates[0] || imagePath,
    isBlob: false,
    originalPath: imagePath
  };
}



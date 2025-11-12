import React, { useState, useEffect, useRef } from 'react';
import { loadImageAsBlob } from '../../utils/imageLoader';
import styles from '../../styles/Components.module.css';

interface ImageViewerProps {
  images: string[];
  imageAlts?: string[];
  onImageClick?: (index: number) => void;
}

const ImageViewer: React.FC<ImageViewerProps> = ({ images, imageAlts = [], onImageClick }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [imageUrls, setImageUrls] = useState<string[]>(images);
  const blobUrlsRef = useRef<string[]>([]);

  useEffect(() => {
    // Load all images as blobs
    const loadImages = async () => {
      const loadedUrls: string[] = [];
      const blobUrls: string[] = [];

      for (const imagePath of images) {
        const result = await loadImageAsBlob(imagePath);
        loadedUrls.push(result.url);
        if (result.isBlob) {
          blobUrls.push(result.url);
        }
      }

      setImageUrls(loadedUrls);
      blobUrlsRef.current = blobUrls;
    };

    loadImages();

    // Cleanup blob URLs
    return () => {
      blobUrlsRef.current.forEach(url => URL.revokeObjectURL(url));
      blobUrlsRef.current = [];
    };
  }, [images]);

  const handleImageClick = (index: number) => {
    setSelectedIndex(index);
    if (onImageClick) {
      onImageClick(index);
    }
  };

  return (
    <div className={styles.imageViewerContainer}>
      <div className={styles.mainImage}>
        <img
          src={imageUrls[selectedIndex] || images[selectedIndex]}
          alt={imageAlts[selectedIndex] || `Image ${selectedIndex + 1}`}
          className={styles.image}
        />
      </div>
      {images.length > 1 && (
        <div className={styles.thumbnails}>
          {images.map((image, index) => (
            <button
              key={image}
              onClick={() => handleImageClick(index)}
              className={`${styles.thumbnailButton} ${selectedIndex === index ? styles.selectedThumbnail : ''}`}
              aria-label={imageAlts[index] || `Select image ${index + 1}`}
              aria-pressed={selectedIndex === index}
            >
              <img
                src={imageUrls[index] || image}
                alt=""
                className={styles.thumbnailImage}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};


export default ImageViewer;



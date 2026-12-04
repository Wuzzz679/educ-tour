import { useEffect } from 'react';

export default function Modal({ image, allImages, onClose, onImageClick }) {
  const currentIndex = allImages.indexOf(image);

  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % allImages.length;
    onImageClick(allImages[nextIndex]);
  };

  const handlePrev = () => {
    const prevIndex = (currentIndex - 1 + allImages.length) % allImages.length;
    onImageClick(allImages[prevIndex]);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex]);

  return (
    <div className="modal-overlay cinematic-modal" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <span className="close-btn" onClick={onClose}>&times;</span>
        
        <button className="nav-btn prev" onClick={handlePrev}>&#10094;</button>
        <img src={image} alt="Enlarged view" className="cinematic-zoom" />
        <button className="nav-btn next" onClick={handleNext}>&#10095;</button>
      </div>
    </div>
  );
}
export default function Modal({ image, allImages, onClose, onImageClick }) {
  const currentIndex = allImages.indexOf(image);

  const handleNext = (e) => {
    e.stopPropagation();
    const nextIndex = (currentIndex + 1) % allImages.length;
    onImageClick(allImages[nextIndex]);
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    const prevIndex = (currentIndex - 1 + allImages.length) % allImages.length;
    onImageClick(allImages[prevIndex]);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <span className="close-btn" onClick={onClose}>&times;</span>
        
        <button className="nav-btn prev" onClick={handlePrev}>&#10094;</button>
        
        <img src={image} alt="Enlarged view" />
        
        <button className="nav-btn next" onClick={handleNext}>&#10095;</button>
      </div>
    </div>
  );
}
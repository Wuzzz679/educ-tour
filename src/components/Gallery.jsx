export default function Gallery({ images, onImageClick }) {
  return (
    <div className="gallery-grid">
      {images.map((img, index) => (
        <div className="image-container" key={index} onClick={() => onImageClick(img)}>
          <img src={img} alt={`Gallery item ${index + 1}`} />
          <div className="image-overlay">
            <span>🔍 View</span>
          </div>
        </div>
      ))}
    </div>
  );
}
import { useState } from 'react';
import Gallery from './Gallery';

export default function JournalEntry({ title, companies, extraInfo, journalText, photos, onImageClick }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="journal-entry">
      <h3>{title}</h3>
      <p><strong>Company Visits:</strong> {companies}</p>
      {extraInfo && <p><strong>{extraInfo}</strong></p>}
      
      <div className={`journal-text-wrapper ${isExpanded ? 'expanded' : ''}`}>
        <p className="journal-text">{journalText}</p>
      </div>
      
      <button className="read-more-btn" onClick={() => setIsExpanded(!isExpanded)}>
        {isExpanded ? 'Read Less ▲' : 'Read More ▼'}
      </button>
      
      <Gallery images={photos} onImageClick={onImageClick} />
    </div>
  );
}
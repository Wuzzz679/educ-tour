import { useState, useEffect } from 'react';
import Gallery from './Gallery';

export default function JournalEntry({ title, companies, extraInfo, journalText, photos, onImageClick }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Stop speaking if the component unmounts (navigating to a new day)
  useEffect(() => {
    return () => window.speechSynthesis.cancel();
  }, []);

  const handleSpeak = () => {
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const textToSpeak = `${title}. Company visits: ${companies}. ${journalText}`;
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    
    // Optional: Try to find a Philippine English or US English voice
    utterance.rate = 0.95; // Slightly slower for better listening
    utterance.pitch = 1;

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
    setIsSpeaking(true);
  };

  return (
    <div className="journal-entry">
      <div className="journal-header">
        <h3>{title}</h3>
        <button 
          className={`speak-btn ${isSpeaking ? 'speaking' : ''}`} 
          onClick={handleSpeak}
          title="Read journal out loud"
        >
          {isSpeaking ? '⏹ Stop' : '🔊 Listen'}
        </button>
      </div>
      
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
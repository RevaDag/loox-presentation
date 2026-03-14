import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XCircle, ChevronRight, AlertCircle, Feather, X } from 'lucide-react';
import type { SlideData } from '../slides';

interface SlideContentProps {
  slide: SlideData;
}

export const SlideContent: React.FC<SlideContentProps> = ({ slide }) => {
  const [fullscreenImage, setFullscreenImage] = useState<string | null>(null);

  // Close full screen on escape
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFullscreenImage(null);
    };
    if (fullscreenImage) window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [fullscreenImage]);

  return (
    <>
      <div className="main-visual-area">
        <AnimatePresence mode="wait">
          {slide.visual ? (
            <motion.div
              key={slide.id + '-visual'}
              initial={{ opacity: 0, scale: 0.98, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              style={{ width: '100%', height: '100%' }}
            >
              <div className="presentation-slide">
                <div className="slide-content-inner">
                  
                  {/* Ribbon Title */}
                  <div className="slide-title-wrapper">
                    <h1 className="slide-title">{slide.title}</h1>
                    {slide.subtitle && <h2 className="slide-subtitle">{slide.subtitle}</h2>}
                    {slide.secondarySubtitle && <h3 className="slide-subtitle" style={{fontSize: 'clamp(1.1rem, 2vw, 1.6rem)', marginTop: '8px', opacity: 0.8}}>{slide.secondarySubtitle}</h3>}
                  </div>

                  {/* Story Text Box replacing the comic bubbles */}
                  {slide.bubbles.length > 0 && (
                    <div className="story-text-wrapper">
                      {slide.bubbles.map((text, i) => (
                        <p key={i} className="story-text">{text}</p>
                      ))}
                    </div>
                  )}

                  {/* Visual Map Content */}
                  {slide.visual.type === 'list' && (
                    <ul className="visual-list">
                      {slide.visual.items?.map((item, i) => {
                        let content = item;
                        let icon = <ChevronRight className="list-icon" size={28} style={{ flexShrink: 0, marginTop: '2px', color: '#4f5e41' }} />;
                        let isHeader = false;

                        if (item.startsWith('❌')) {
                          icon = <XCircle className="list-icon" size={28} style={{ flexShrink: 0, marginTop: '2px', color: '#7b2c2c' }} />;
                          content = item.replace('❌', '').trim();
                        } else if (item.startsWith('•')) {
                          icon = <Feather className="list-icon" size={28} style={{ flexShrink: 0, marginTop: '2px', color: '#3b5c6b' }} />;
                          content = item.replace('•', '').trim();
                        } else if (/^\d+\./.test(item) || !item.includes(':')) {
                            isHeader = true;
                            icon = <AlertCircle className="list-icon" size={28} style={{ flexShrink: 0, marginTop: '2px', color: '#7b2c2c' }} />;
                        }

                        const parts = content.split(':');
                        const formattedContent = parts.length > 1 && !isHeader ? (
                          <>
                            <strong>{parts[0]}:</strong> {parts.slice(1).join(':')}
                          </>
                        ) : (
                          <span className={isHeader ? 'header-text' : ''}>{content}</span>
                        );

                        return (
                          <li key={i} className={isHeader ? "list-header" : "list-item"}>
                            {!isHeader && icon}
                            <div className="list-content">{formattedContent}</div>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                  {slide.visual.type === 'mockup' && (
                    <div className="mockup-content">
                        {slide.visual.image && (
                          <img 
                            src={slide.visual.image} 
                            alt="Mockup Screenshot" 
                            style={{ maxWidth: '100%', maxHeight: '40vh', borderRadius: '8px', marginBottom: '15px', border: '2px solid rgba(62, 52, 47, 0.2)', objectFit: 'contain', cursor: 'pointer' }} 
                            onClick={() => setFullscreenImage(slide.visual?.image || null)}
                          />
                        )}
                        <div>{slide.visual.content}</div>
                    </div>
                  )}

                  {slide.visual.type === 'split' && (
                    <div className="split-content">
                      <div className="split-text">
                        {slide.visual.items?.map((item, i) => (
                           <div key={i} className="split-text-item">
                               <Feather className="list-icon" size={24} style={{ flexShrink: 0, marginTop: '2px', color: '#3b5c6b', marginRight: '10px' }} />
                               <span>{item.replace('•', '').trim()}</span>
                           </div>
                        ))}
                      </div>
                      <div className="split-image">
                          {slide.visual.image && (
                            <img 
                              src={slide.visual.image} 
                              alt="Split Content Screenshot" 
                              style={{ cursor: 'pointer' }}
                              onClick={() => setFullscreenImage(slide.visual?.image || null)}
                            />
                          )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={slide.id + '-text'}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.8 }}
              className="text-only-slide"
            >
              <h1 className="text-only-title">{slide.title}</h1>
              {slide.subtitle && <h2 className="text-only-subtitle" style={{marginBottom: slide.secondarySubtitle ? '10px' : '30px', fontWeight: 600}}>{slide.subtitle}</h2>}
              {slide.secondarySubtitle && <h3 className="text-only-subtitle" style={{marginBottom: '30px', fontWeight: 500, fontSize: 'clamp(1.2rem, 2.5vw, 1.8rem)'}}>{slide.secondarySubtitle}</h3>}
              {slide.bubbles.length > 0 && (
                <p className="text-only-subtitle" style={{opacity: 0.8}}>{slide.bubbles.join(" ")}</p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Fullscreen Image Overlay */}
      <AnimatePresence>
        {fullscreenImage && (
          <motion.div 
            className="fullscreen-image-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFullscreenImage(null)}
          >
            <button className="close-fullscreen-btn" onClick={() => setFullscreenImage(null)}>
              <X size={32} />
            </button>
            <motion.img 
              src={fullscreenImage} 
              alt="Fullscreen View" 
              className="fullscreen-image"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()} /* Prevent bubbling when clicking image */
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};


import { useState, useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { slides } from './slides';
import { SlideContent } from './components/SlideContent';

function App() {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const synth = window.speechSynthesis;
  const lastSpokenSlide = useRef<number | null>(null);

  const slide = slides[currentSlideIndex];
  const isLast = currentSlideIndex === slides.length - 1;

  // Narration Effect
  useEffect(() => {
    // Stop any currently playing audio immediately when changing slides
    synth.cancel();

    if (isMuted) return;
    
    // Prevent re-triggering the same slide during React strict mode double-renders
    if (lastSpokenSlide.current === currentSlideIndex) return;
    lastSpokenSlide.current = currentSlideIndex;

    const fullText = slide.bubbles.join('. ');
    if (!fullText) return;

    // Small delay to let the animation start
    const timeoutId = setTimeout(() => {
      const utterance = new SpeechSynthesisUtterance(fullText);
      
      const voices = synth.getVoices();
      
      // Attempt to find the most premium/natural voice
      const preferredVoice = 
        voices.find(v => v.lang.includes('en') && v.name.toLowerCase().includes('guy') && v.name.toLowerCase().includes('natural')) ||
        voices.find(v => v.lang.includes('en') && v.name.includes('Matthew')) ||
        voices.find(v => v.lang.includes('en') && v.name.includes('Brian')) ||
        voices.find(v => v.name === 'Google UK English Male' || v.name === 'Google US English Male') ||
        voices.find(v => v.lang.includes('en-US')) || 
        voices.find(v => v.lang.includes('en-GB'));

      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }
      
      // Slightly slow down the rate for a more conversational, less robotic pace
      utterance.rate = 0.95;
      utterance.pitch = 1.0;
      synth.speak(utterance);
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [currentSlideIndex, slide, isMuted, synth]);

  const nextSlide = () => {
    if (!isLast) setCurrentSlideIndex((prev) => prev + 1);
  };

  const prevSlide = () => {
    if (currentSlideIndex > 0) setCurrentSlideIndex((prev) => prev - 1);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Space' || e.key === 'Enter') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlideIndex]);

  const progressPercentage = ((currentSlideIndex + 1) / slides.length) * 100;

  return (
    <div className="app-container">
      {/* Removed tap area to allow scrolling and standard interactions */}

      <div className="progress-container">
        <div 
          className="progress-fill" 
          style={{ width: `${progressPercentage}%` }} 
        />
      </div>

      <main className="presentation-layout">
        <SlideContent slide={slide} />
      </main>

      <div className="merchant-avatar-container">
        <img src={slide.cornerImage || "/images/My Images/MerchantDefault.png"} alt="Merchant Avatar" />
      </div>

      <div className="keyboard-nav">
        {currentSlideIndex === 0 && (
          <div className="nav-tooltip">
            Turn the pages with your <strong>keyboard arrows</strong><br/>to follow the tale!
          </div>
        )}
        <div className="keys-container">
          <div className="nav-key" onClick={(e) => { e.stopPropagation(); setIsMuted(!isMuted); }} title="Toggle Narration">
            {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
          </div>
          <div className="nav-key" onClick={(e) => { 
            e.stopPropagation(); 
            // Reset the spoken tracker so if they navigate back, it speaks again
            lastSpokenSlide.current = null;
            prevSlide(); 
          }}><ArrowLeft size={24} /></div>
          <div className="nav-key accent" onClick={(e) => { 
            e.stopPropagation(); 
            lastSpokenSlide.current = null;
            nextSlide(); 
          }}><ArrowRight size={24} /></div>
        </div>
      </div>
    </div>
  );
}

export default App;

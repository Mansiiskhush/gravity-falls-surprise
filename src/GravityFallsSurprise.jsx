import React, { useState, useEffect, useCallback, useRef } from 'react';
// CORRECTED ICON IMPORTS: All these icons are verified to exist in lucide-react.
import { Heart, Compass, Star, Sparkles, Axe, Headset, PawPrint, ScrollText } from 'lucide-react'; 

// --- Configuration Data ---
const styles = {
  fontGravity: { fontFamily: 'Permanent Marker, cursive' },
  textShadow: { textShadow: '2px 2px 4px rgba(0, 0, 0, 0.6)' },
};

const characterData = [
  // IMPORTANT: Ensure these image names match the files in your public folder exactly!
  {
    name: "Mabel Pines",
    color: '#e74c76', 
    videoLink: "https://youtu.be/9KevsZwGPYY?si=xD0LtRucP7_7Rqhq",
    icon: Heart,
    description: "The Queen of all things glittery and fun!",
    mainImg: `${process.env.PUBLIC_URL}/mable.png`, 
    flipImg: `${process.env.PUBLIC_URL}/mable_flip.jpg`, 
  },
  {
    name: "Dipper Pines",
    color: '#3498db', 
    videoLink: "https://youtu.be/L9OZ0OJ3HSA?si=KQl0HywWnvZhEqpf",
    icon: Compass,
    description: "The fearless mystery hunter and journal keeper.",
    mainImg: `${process.env.PUBLIC_URL}/dipper.png`, 
    flipImg: `${process.env.PUBLIC_URL}/dipper_flip.jpg`, 
  },
  {
    name: "Grunkle Stan",
    color: '#7f8c8d', 
    videoLink: "https://youtu.be/6oJcW0Tk_Gw?si=8xGEkZ65wRAZC1w8",
    icon: Star,
    description: "The lovable grump and Mystery Shack owner.",
    mainImg: `${process.env.PUBLIC_URL}/uncle.png`, 
    flipImg: `${process.env.PUBLIC_URL}/stan_flip.jpg`, 
  },
  {
    name: "Soos Ramirez",
    color: '#27ae60', 
    videoLink: "https://youtu.be/f5XnkHImmSM?si=hpdkJ9TjfGSv-lnn", 
    icon: Sparkles,
    description: "The best handyman and friend a sister could ask for!",
    mainImg: `${process.env.PUBLIC_URL}/soos.png`, 
    flipImg: `${process.env.PUBLIC_URL}/Soos_flip.jpg`, 
  },
  {
    name: "Wendy Corduroy",
    color: '#a0522d', // Sienna/Wood
    videoLink: "https://youtu.be/C_nJ8saY13k?si=oRplQgdQyFfsq51W",
    icon: Axe,
    description: "The coolest cashier and best friend in Gravity Falls.",
    mainImg: `${process.env.PUBLIC_URL}/wendy.png`, 
    flipImg: `${process.env.PUBLIC_URL}/wendy_flip.jpg`, 
  },
  {
    name: "Robbie Valentino",
    color: '#800080', // Purple
    videoLink: "https://youtu.be/hoBBVnhGkKo?si=XY-jEJvVPrJsR7FY",
    icon: Headset,
    description: "Mabel's former crush, resident angst-filled guitarist.",
    mainImg: `${process.env.PUBLIC_URL}/robbie.png`, 
    flipImg: `${process.env.PUBLIC_URL}/robbie_flip.jpg`, 
  },
  {
    name: "Waddles",
    color: '#ff69b4', // Hot Pink
    videoLink: "https://youtu.be/itcSxod2yoY?si=UsOF165bO5Lg5SO_",
    icon: PawPrint, 
    description: "Mabel's beloved pet pig and co-star of many adventures.",
    mainImg: `${process.env.PUBLIC_URL}/pig.png`, 
    flipImg: `${process.env.PUBLIC_URL}/pig_flip.jpg`, 
  },
  {
    name: "Old Man McGucket",
    color: '#e3d262', // Gold/Yellow
    videoLink: "https://youtube.com/shorts/n6keTZHNZxg?si=e-x4Bi-qVWV0YQC-",
    icon: ScrollText, 
    description: "The local crackpot inventor and keeper of secrets.",
    mainImg: `${process.env.PUBLIC_URL}/oldiie.png`, 
    flipImg: `${process.env.PUBLIC_URL}/oldiie_flip.jpg`, 
  },
];

// YouTube video ID for the Gravity Falls intro
const INTRO_VIDEO_ID = "X2DUpDxFJyg"; 

// --- Character Image Flip Component ---
const CharacterImageFlip = ({ mainImg, flipImg, name }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Fallback placeholder function
  const handleError = (e, path) => {
    console.error(`Error loading image for ${name} at path: ${path}`);
    setImageError(true);
  };
  
  if (imageError) {
    // Return a simple placeholder image to prevent layout issues if image fails
    return (
      <div 
        style={{
          width: '150px',
          height: '200px',
          borderRadius: '12px',
          backgroundColor: '#544638',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontSize: '12px',
        }}>
        Image Missing
      </div>
    );
  }

  return (
    <div
      style={{
        width: '150px',
        height: '200px',
        perspective: '1000px',
        cursor: 'pointer',
      }}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          transition: 'transform 0.6s',
          transformStyle: 'preserve-3d',
          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
      >
        {/* Front side (Main Image) */}
        <div style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          backfaceVisibility: 'hidden',
          borderRadius: '12px',
          overflow: 'hidden',
          boxShadow: '0 4px 10px rgba(0, 0, 0, 0.5)',
          border: '4px solid #fff',
        }}>
          <img 
            src={mainImg} 
            alt={name} 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
            onError={(e) => handleError(e, mainImg)}
          />
        </div>

        {/* Back side (Flip Image) */}
        <div style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          backfaceVisibility: 'hidden',
          borderRadius: '12px',
          overflow: 'hidden',
          boxShadow: '0 4px 10px rgba(0, 0, 0, 0.5)',
          transform: 'rotateY(180deg)',
          border: '4px solid #f39c12',
        }}>
          <img 
            src={flipImg} 
            alt={`Symbol for ${name}`} 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
            onError={(e) => handleError(e, flipImg)}
          />
        </div>
      </div>
    </div>
  );
};

// --- Character Card Component ---
const CharacterButton = ({ name, color, videoLink, Icon, description }) => {
  const [isHovered, setIsHovered] = useState(false);

  const characterImage = characterData.find(c => c.name === name);
  const shouldRenderImage = characterImage && characterImage.mainImg && characterImage.flipImg;

  const handleClick = () => {
    window.open(videoLink, '_blank');
  };

  const cardStyle = {
    backgroundColor: `rgba(0, 0, 0, 0.6)`, 
    borderColor: color,
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    transform: isHovered ? 'scale(1.03)' : 'scale(1)',
    boxShadow: isHovered ? `0 0 20px ${color}` : '0 10px 15px -3px rgba(0, 0, 0, 0.8)',
    padding: '20px',
    borderRadius: '16px',
    borderWidth: '4px',
    cursor: 'pointer',
  };

  return (
    <div
      style={{ 
        display: 'flex', 
        gap: '20px', 
        alignItems: 'center',
        width: '100%',
        maxWidth: '550px', 
        margin: '0 auto', 
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Left Side: Character Image with Flip Effect */}
      {shouldRenderImage && (
        <CharacterImageFlip 
            mainImg={characterImage.mainImg} 
            flipImg={characterImage.flipImg} 
            name={name} 
        />
      )}

      {/* Right Side: Button/Card */}
      <div onClick={handleClick} style={{ ...cardStyle, flexGrow: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
          <div style={{
            padding: '8px',
            borderRadius: '50%',
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            color: color,
            marginRight: '15px',
          }}>
            {Icon && <Icon style={{ width: '30px', height: '30px' }} strokeWidth={2} />}
          </div>
          <h2 style={{ 
            fontSize: '1.5rem', 
            fontWeight: '900', 
            color: 'white', 
            ...styles.fontGravity, 
            ...styles.textShadow 
          }}>
            {name}
          </h2>
        </div>
        
        <p style={{ fontSize: '1rem', color: '#ccc', marginBottom: '10px' }}>
          {description}
        </p>
        <div style={{ 
          fontSize: '0.75rem', 
          fontWeight: 'bold', 
          color: 'white', 
          backgroundColor: color, 
          padding: '4px 12px', 
          borderRadius: '9999px', 
          display: 'inline-block' 
        }}>
          PLAY VIDEO
        </div>
      </div>
    </div>
  );
};

// --- Main Application Component ---
export default function App() {
  // isReady tracks if the BOO! button has been clicked (and video starts)
  const [isReady, setIsReady] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [isFading, setIsFading] = useState(false);

  // Function called when the BOO! button is clicked
  const handleBooClick = () => {
    // START AUDIO AND VIDEO WITH SOUND
    setIsReady(true);
  };

  // Unified scroll handler for transitions
  const handleScroll = useCallback(() => {
    const scrollThreshold = 100;
    
    // 1. SCROLL DOWN (Video -> Content)
    if (window.scrollY > scrollThreshold && !isFading && !hasScrolled) {
      
      setIsFading(true);
      setTimeout(() => {
        setHasScrolled(true);
        setIsFading(false);
      }, 1500); 
    } 
    // 2. SCROLL UP (Content -> Video/BOO! Reset)
    else if (window.scrollY < scrollThreshold && !isFading && hasScrolled) {
      
      // Reset the state to show the BOO! button again
      setIsFading(true);
      setTimeout(() => {
        setHasScrolled(false);
        setIsReady(false); // Reset to BOO! state
        setIsFading(false);
      }, 1500);
      
      // To ensure the visual restart: force page position reset
      window.scrollTo(0, 0); 
    }
  }, [hasScrolled, isFading]); 

  useEffect(() => {
    // Attach scroll listener once on mount.
    window.addEventListener('scroll', handleScroll);

    // Custom font link injection
    const fontLink = document.createElement('link');
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Permanent+Marker&display=swap';
    fontLink.rel = 'stylesheet';
    if (!document.head.querySelector(`link[href="${fontLink.href}"]`)) {
      document.head.appendChild(fontLink);
    }

    return () => {
      // Clean up on unmount
      window.removeEventListener('scroll', handleScroll);
    };
  }, [handleScroll]);

  // Base style for the main wrapper (controls the overall scroll height and background)
  const mainContainerStyle = {
    minHeight: hasScrolled ? '100vh' : '200vh', 
    padding: hasScrolled ? '32px 16px' : '0', 
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: hasScrolled ? 'flex-start' : 'center',
    fontFamily: 'Inter, sans-serif',
    backgroundColor: 'black', 
    position: 'relative',
    transition: 'background-image 1.5s ease',
    backgroundImage: hasScrolled ? `url(${process.env.PUBLIC_URL}/image_9715c4.jpg)` : 'none',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed',
  };

  const fadeOverlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100vh',
    backgroundColor: 'black',
    opacity: isFading ? 1 : 0,
    pointerEvents: 'none', 
    zIndex: 99,
    transition: 'opacity 1.5s ease',
  };

  const mainContent = (
    <div 
        style={{ 
            position: 'relative', 
            zIndex: 1, 
            width: '100%', 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            paddingTop: '5rem',
            // Placeholder space for the video screen above
            marginTop: hasScrolled ? '0' : '100vh', 
        }}>
      
      {/* Header (No box, just text) */}
      <h1 style={{ 
        fontSize: '3.5rem', 
        fontWeight: '900', 
        color: '#f39c12', 
        marginBottom: '4rem', 
        ...styles.fontGravity, 
        ...styles.textShadow 
      }}>
        WELCOME TO THE MYSTERY SHACK!
      </h1>

      {/* Character Grid: Responsive 2-column layout */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', 
        gap: '40px', 
        width: '90%', 
        maxWidth: '1200px', 
        padding: '0 20px',
        margin: '0 auto',
      }}>
        {characterData.map((character) => (
          <CharacterButton
            key={character.name}
            {...character}
          />
        ))}
      </div>
      
      {/* Footer / Fun Message */}
      <footer style={{ marginTop: '5rem', marginBottom: '2rem', textAlign: 'center', fontSize: '0.875rem', fontWeight: '500', color: 'white' }}>
        <p style={{ backgroundColor: 'rgba(0,0,0,0.5)', padding: '0.75rem', borderRadius: '0.75rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' , ...styles.fontGravity}}>
            "Trust No One." Except your awesome sibling! 💖
        </p>
      </footer>
    </div>
  );

  const videoContent = (
    // The video content is only visible if isReady is true and hasScrolled is false
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100vh', overflow: 'hidden', zIndex: 10 }}>
      {/* YouTube Iframe for the video - Fixed to viewport */}
      <iframe 
        title="Gravity Falls Intro"
        width="100%" 
        height="100%" 
        // REMOVED mute=1 parameter. The video should play with sound on click.
        // NOTE: The video will restart every time this component renders, effectively resetting the video.
        src={`https://www.youtube.com/embed/${INTRO_VIDEO_ID}?autoplay=1&controls=0&loop=1&playlist=${INTRO_VIDEO_ID}&rel=0&showinfo=0`}
        frameBorder="0"
        allow="autoplay; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          minWidth: '100vw', 
          minHeight: '100vh',
          pointerEvents: 'none', 
        }}
      ></iframe>

      {/* Scroll Hint */}
      <div style={{ position: 'fixed', bottom: '10vh', width: '100%', textAlign: 'center', zIndex: 11, color: 'white' }}>
          <p style={{ fontSize: '1.5rem', fontWeight: 'bold', animation: 'pulse 1.5s infinite', ...styles.fontGravity }}>
              SCROLL DOWN TO ENTER
          </p>
      </div>

      <style>{`
          @keyframes pulse {
              0% { transform: scale(1); opacity: 1; }
              50% { transform: scale(1.05); opacity: 0.7; }
              100% { transform: scale(1); opacity: 1; }
          }
      `}</style>
    </div>
  );
  
  const booButton = (
      <div style={{ 
          position: 'fixed', 
          top: 0, 
          left: 0, 
          width: '100%', 
          height: '100vh', 
          backgroundColor: 'black',
          zIndex: 100, 
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
      }}>
          <button 
              onClick={handleBooClick}
              style={{
                  padding: '1.5rem 3rem',
                  fontSize: '2.5rem',
                  fontWeight: 'bold',
                  fontFamily: styles.fontGravity.fontFamily,
                  color: '#e67e22',
                  backgroundColor: 'white',
                  border: '5px solid #e67e22',
                  borderRadius: '15px',
                  boxShadow: '0 10px 20px rgba(0,0,0,0.5)',
                  cursor: 'pointer',
                  transition: 'transform 0.2s, box-shadow 0.2s',
              }}
              onMouseEnter={(e) => { e.target.style.transform = 'scale(1.1)'; }}
              onMouseLeave={(e) => { e.target.style.transform = 'scale(1.0)'; }}
              onTouchStart={(e) => { e.target.style.transform = 'scale(0.95)'; }}
              onTouchEnd={(e) => { e.target.style.transform = 'scale(1.0)'; }}
          >
              BOO!
          </button>
      </div>
  );

  return (
    <>
      {/* 1. Show BOO! button initially, covering everything */}
      {!isReady && !hasScrolled && booButton}

      {/* 2. Show Video Content when ready (clicked BOO!) */}
      {isReady && !hasScrolled && videoContent}
      
      {/* 3. The Main Content Container (scrollable) */}
      <div style={mainContainerStyle}>
        {/* 4. The Main Content and Placeholder */}
        {mainContent}
      </div>
      
      {/* 5. Fade Overlay for smooth transitions */}
      <div style={fadeOverlayStyle}></div>
    </>
  );
}
import { useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import weddingConfig from './config/weddingConfig';
import { ambientRagaEngine } from './utils/audioEngine';
import { WatercolorBackground } from './components/WatercolorBackground';
import { HeroSection } from './components/HeroSection';
import { InvitationSection } from './components/InvitationSection';
import { EventsSection } from './components/EventsSection';
import { CountdownSection } from './components/CountdownSection';
import { GallerySection } from './components/GallerySection';
import { VenueSection } from './components/VenueSection';
import { RsvpSection } from './components/RsvpSection';
import { MusicToggle } from './components/MusicToggle';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';

export default function App() {
  const [isInvitationOpen, setIsInvitationOpen] = useState(false);
  const [showNav, setShowNav] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef(null);

  const hasCustomAudio = Boolean(weddingConfig.music.src && weddingConfig.music.src.trim());

  // Reveal subtle sticky navigation bar once visitor scrolls past the hero
  useEffect(() => {
    const onScroll = () => {
      setShowNav(window.scrollY > window.innerHeight * 0.6);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Cleanup Web Audio on unmount
  useEffect(() => {
    return () => {
      ambientRagaEngine.pause();
    };
  }, []);

  const startMusic = async () => {
    if (hasCustomAudio && audioRef.current) {
      try {
        audioRef.current.volume = weddingConfig.music.defaultVolume ?? 0.42;
        audioRef.current.muted = isMuted;
        await audioRef.current.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
      return;
    }

    const ok = await ambientRagaEngine.play(weddingConfig.music.defaultVolume ?? 0.42);
    ambientRagaEngine.setMuted(isMuted);
    setIsPlaying(ok);
  };

  const pauseMusic = () => {
    if (hasCustomAudio && audioRef.current) {
      audioRef.current.pause();
    } else {
      ambientRagaEngine.pause();
    }
    setIsPlaying(false);
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      pauseMusic();
    } else {
      startMusic();
    }
  };

  const handleToggleMute = () => {
    setIsMuted((prev) => {
      const next = !prev;
      if (hasCustomAudio && audioRef.current) {
        audioRef.current.muted = next;
      } else {
        ambientRagaEngine.setMuted(next);
      }
      return next;
    });
  };

  const handleOpenInvitation = () => {
    setIsInvitationOpen(true);
    if (!isPlaying) {
      startMusic();
    }
    const target = document.getElementById('invitation');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip">
        <WatercolorBackground backgroundImage={weddingConfig.hero.backgroundImage} />

        {/* Optional custom MP3 audio element (only rendered when music.src is configured) */}
        {hasCustomAudio ? (
          <audio ref={audioRef} src={weddingConfig.music.src} loop preload="none" />
        ) : null}

        <Navigation
          items={weddingConfig.navigation}
          monogram={weddingConfig.couple.monogram}
          visible={showNav}
        />

        <main className="relative z-10">
          <HeroSection
            config={weddingConfig}
            isOpen={isInvitationOpen}
            onOpenInvitation={handleOpenInvitation}
          />

          <InvitationSection config={weddingConfig} />
          <EventsSection events={weddingConfig.events} />
          <CountdownSection wedding={weddingConfig.wedding} />
          <GallerySection photos={weddingConfig.gallery} />
          <VenueSection wedding={weddingConfig.wedding} />
          <RsvpSection rsvp={weddingConfig.rsvp} couple={weddingConfig.couple} />
        </main>

        <Footer config={weddingConfig} />

        <MusicToggle
          isPlaying={isPlaying}
          isMuted={isMuted}
          onTogglePlay={handleTogglePlay}
          onToggleMute={handleToggleMute}
          title={weddingConfig.music.title}
        />
      </div>
    </MotionConfig>
  );
}

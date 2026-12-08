import { useEffect, useRef, useState } from 'react';
import { Film, Play, Volume2, VolumeX } from 'lucide-react';
import { AspectRatioVariant } from '../data/portfolio';

export const ASPECT_CLASS_MAP: Record<AspectRatioVariant, string> = {
  '16:9': 'aspect-video',
  '9:16': 'aspect-[9/16]',
  '4:3': 'aspect-[4/3]',
};

interface VideoFrameProps {
  aspectRatio: AspectRatioVariant;
  thumbnail: string;
  alt: string;
  videoPreviewUrl?: string;
  fitMode?: 'cover' | 'contain';
  topLeftBadge?: string;
  topRightBadge?: string;
  showPlayOverlay?: boolean;
  /** Enables a per-frame muted-by-default sound toggle that resets to muted when playback ends */
  enableSoundToggle?: boolean;
  /** Keeps the static thumbnail visible at rest and reveals the video on hover */
  preferPosterAtRest?: boolean;
  /** When provided, renders a sibling overlay trigger button so inner action buttons remain valid HTML */
  onOpen?: () => void;
  className?: string;
}

/**
 * Reusable aspect-ratio-aware video/thumbnail preview frame.
 * Reserves exact aspect geometry to prevent layout shifts while lazy media loads,
 * and lazily attaches MP4 preview streams once near the viewport.
 */
export function VideoFrame({
  aspectRatio,
  thumbnail,
  alt,
  videoPreviewUrl,
  fitMode = 'cover',
  topLeftBadge,
  topRightBadge,
  showPlayOverlay = true,
  enableSoundToggle = false,
  preferPosterAtRest = false,
  onOpen,
  className = '',
}: VideoFrameProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const endedRef = useRef(false);

  const [inView, setInView] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [hoverPreviewFailed, setHoverPreviewFailed] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const objectFitClass = fitMode === 'contain' ? 'object-contain' : 'object-cover';

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleMouseEnter = () => {
    setIsHovering(true);
    if (videoRef.current && !hoverPreviewFailed) {
      if (enableSoundToggle && endedRef.current) {
        endedRef.current = false;
        setIsMuted(true);
        videoRef.current.muted = true;
      }
      videoRef.current.play().catch(() => {
        // Hover autoplay may be restricted on some browsers
      });
    }
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  const handleToggleSound = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  const showVideoSurface = videoLoaded && (!preferPosterAtRest || isHovering);

  return (
    <div
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative w-full overflow-hidden rounded-md border border-white/10 bg-[#151515] transition-colors duration-500 group-hover:border-[#FF6838]/75 ${ASPECT_CLASS_MAP[aspectRatio]} ${className}`}
    >
      {/* Fallback Poster Image while MP4 metadata decodes (zero layout shift) */}
      <img
        src={thumbnail}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setImageLoaded(true)}
        className={`h-full w-full ${objectFitClass} transition-all duration-700 ease-cinema group-hover:scale-[1.03] ${
          imageLoaded && !showVideoSurface ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Lazy-Loaded MP4 First-Frame & Hover Preview */}
      {videoPreviewUrl && inView && !hoverPreviewFailed && (
        <video
          ref={videoRef}
          src={`${videoPreviewUrl}#t=0.1`}
          muted={enableSoundToggle ? isMuted : true}
          loop={!enableSoundToggle}
          playsInline
          preload="metadata"
          onLoadedData={() => setVideoLoaded(true)}
          onPlay={() => {
            if (enableSoundToggle && endedRef.current) {
              endedRef.current = false;
              setIsMuted(true);
              if (videoRef.current) {
                videoRef.current.muted = true;
              }
            }
          }}
          onEnded={() => {
            if (enableSoundToggle) {
              endedRef.current = true;
              setIsMuted(true);
              if (videoRef.current) {
                videoRef.current.muted = true;
                videoRef.current.currentTime = 0;
              }
            }
          }}
          onError={() => setHoverPreviewFailed(true)}
          className={`pointer-events-none absolute inset-0 h-full w-full ${objectFitClass} transition-all duration-700 ease-cinema ${
            isHovering ? 'scale-[1.03]' : 'scale-100'
          } ${showVideoSurface ? 'opacity-100' : 'opacity-0'}`}
        />
      )}

      {/* Subtle Dark Vignette */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-transparent to-[#080808]/35 opacity-80 transition-opacity duration-500 group-hover:opacity-65" />

      {/* Sibling click trigger when interactive action buttons sit inside the frame */}
      {onOpen && (
        <button
          type="button"
          onClick={onOpen}
          aria-label={`Play ${alt}`}
          className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-none"
        />
      )}

      {/* Top Glassmorphic Metadata Pills */}
      {(topLeftBadge || topRightBadge) && (
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-2 p-3 sm:p-4">
          {topLeftBadge ? (
            <span className="glass-surface px-2.5 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-white">
              {topLeftBadge}
            </span>
          ) : (
            <span />
          )}
          {topRightBadge && (
            <span className="glass-surface px-2.5 py-1 font-sans text-[10px] uppercase tracking-[0.14em] text-[#A1A1A1]">
              {topRightBadge}
            </span>
          )}
        </div>
      )}

      {/* Individual Sound Toggle Button (when enabled for category) */}
      {enableSoundToggle && (
        <button
          type="button"
          onClick={handleToggleSound}
          aria-label={isMuted ? `Enable audio for ${alt}` : `Mute audio for ${alt}`}
          aria-pressed={!isMuted}
          className="glass-surface absolute bottom-3 right-3 z-20 flex h-8 w-8 items-center justify-center rounded-[4px] text-white transition-colors hover:border-[#FF6838] hover:text-[#FF6838]"
        >
          {isMuted ? (
            <VolumeX className="h-3.5 w-3.5 text-[#A1A1A1]" />
          ) : (
            <Volume2 className="h-3.5 w-3.5 text-[#FF6838]" />
          )}
        </button>
      )}

      {/* Center Play Indicator on Hover */}
      {showPlayOverlay && (
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center opacity-0 transition-all duration-300 group-hover:opacity-100">
          <span className="accent-orange-gradient flex h-14 w-14 items-center justify-center rounded-full text-[#0D0D0D] shadow-[0_10px_30px_rgba(255,104,56,0.35)] transition-transform duration-300 group-hover:scale-105">
            <Play className="ml-0.5 h-5 w-5 fill-current" />
          </span>
        </div>
      )}
    </div>
  );
}

interface ModalVideoStageProps {
  aspectRatio: AspectRatioVariant;
  mp4Url?: string;
  embedUrl?: string;
  poster: string;
  title: string;
  /** Locks playback to muted and hides the native volume/mute controls */
  audioDisabled?: boolean;
  /** Starts playback muted with a standalone glass toggle and auto-mutes on completion */
  defaultMutedToggle?: boolean;
}

/**
 * Reusable aspect-ratio-aware video player stage for project detail modals.
 * Preserves true 16:9, 9:16, or 4:3 proportions without stretching or cropping footage.
 */
export function ModalVideoStage({
  aspectRatio,
  mp4Url,
  embedUrl,
  poster,
  title,
  audioDisabled = false,
  defaultMutedToggle = false,
}: ModalVideoStageProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const endedRef = useRef(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [isMuted, setIsMuted] = useState(Boolean(audioDisabled || defaultMutedToggle));

  useEffect(() => {
    endedRef.current = false;
    setVideoFailed(false);
    setIsMuted(Boolean(audioDisabled || defaultMutedToggle));
  }, [mp4Url, audioDisabled, defaultMutedToggle]);

  const handleToggleSound = () => {
    if (audioDisabled) return;
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  const stageWrapperClass =
    aspectRatio === '9:16'
      ? 'mx-auto w-full max-w-[320px] sm:max-w-[360px] aspect-[9/16]'
      : aspectRatio === '4:3'
        ? 'mx-auto w-full max-w-3xl aspect-[4/3]'
        : 'w-full aspect-video';

  return (
    <div className="relative w-full border-b border-[#262626] bg-[#060606] px-4 py-4 sm:px-8 sm:py-6">
      <div
        className={`relative overflow-hidden rounded-lg border border-white/10 bg-[#0D0D0D] shadow-2xl ${stageWrapperClass}`}
      >
        {embedUrl ? (
          <iframe
            src={embedUrl}
            title={title}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            className="h-full w-full"
          />
        ) : mp4Url && !videoFailed ? (
          <>
            <video
              ref={videoRef}
              key={mp4Url}
              src={mp4Url}
              poster={poster}
              controls
              autoPlay
              playsInline
              muted={audioDisabled ? true : isMuted}
              preload="metadata"
              onPlay={(e) => {
                if (defaultMutedToggle && endedRef.current) {
                  endedRef.current = false;
                  setIsMuted(true);
                  e.currentTarget.muted = true;
                }
              }}
              onEnded={(e) => {
                if (defaultMutedToggle) {
                  endedRef.current = true;
                  setIsMuted(true);
                  e.currentTarget.muted = true;
                }
              }}
              onVolumeChange={(e) => {
                if (audioDisabled && !e.currentTarget.muted) {
                  e.currentTarget.muted = true;
                } else if (defaultMutedToggle) {
                  setIsMuted(e.currentTarget.muted || e.currentTarget.volume === 0);
                }
              }}
              onError={() => setVideoFailed(true)}
              className={`h-full w-full bg-[#080808] object-contain ${
                audioDisabled ? 'audio-disabled-video' : ''
              }`}
            />

            {defaultMutedToggle && (
              <button
                type="button"
                onClick={handleToggleSound}
                aria-label={isMuted ? `Enable audio for ${title}` : `Mute audio for ${title}`}
                aria-pressed={!isMuted}
                className="glass-surface absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-[4px] text-white transition-colors hover:border-[#FF6838] hover:text-[#FF6838]"
              >
                {isMuted ? (
                  <VolumeX className="h-4 w-4 text-[#A1A1A1]" />
                ) : (
                  <Volume2 className="h-4 w-4 text-[#FF6838]" />
                )}
              </button>
            )}
          </>
        ) : (
          <div className="relative flex h-full w-full items-center justify-center bg-[#080808]">
            <img
              src={poster}
              alt={title}
              className="h-full w-full object-cover opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#0D0D0D]/60 to-transparent" />
            <div className="relative z-10 flex flex-col items-center px-5 text-center">
              <div className="glass-surface mb-3 flex h-12 w-12 items-center justify-center text-[#FF6838]">
                <Film className="h-5 w-5" />
              </div>
              <p className="font-display text-lg font-semibold text-white">
                {aspectRatio} Video Slot Ready
              </p>
              <p className="mt-1 max-w-sm font-sans text-xs leading-relaxed text-[#A1A1A1]">
                Unable to load <code className="text-[#FF6838]">{mp4Url}</code>. Verify the file
                exists in <code className="text-white">public/videos/</code>.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

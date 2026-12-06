import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";

import TypedPhrase from "../../../Common/TypedPhrase/TypedPhrase.jsx";
import SectionTitleLine from "../../../Common/SectionTitleLine/SectionTitleLine.jsx";
import { INTERN_VIDEOS, embedFor, thumbnailFor } from "./internVideos.js";
import "./HearFromOurInterns.css";

/* =============================================================================
   HEAR FROM OUR INTERNS — intern video reviews from our YouTube channel
   (Internship page, after Success Stories). Videos: internVideos.js.
   - Video cards move continuously from right to left in a seamless loop;
     visitors can pause the rail and move one card at a time with the controls.
   - Each card shows the YouTube thumbnail. Tapping it plays the video in the
     card, with sound; the row stops while a video plays. Only one plays at a
     time. Nothing loads from YouTube until a card is tapped.
   - "Reduce motion": a still row.
   ============================================================================= */

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

function VideoCard({ video, playing, onPlay, onClose, hidden }) {
  const who = video.name || "ProJenius Intern";
  return (
    <article className={`pjiv__card${video.wide ? " is-wide" : ""}${playing ? " is-playing" : ""}`}>
      {playing ? (
        <>
          <iframe
            className="pjiv__frame"
            src={embedFor(video)}
            title={`${who}: ${video.label}`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
          <button type="button" className="pjiv__close" onClick={onClose} aria-label="Stop video">
            <X size={16} aria-hidden="true" />
          </button>
        </>
      ) : (
        <button type="button" className="pjiv__poster" onClick={onPlay} tabIndex={hidden ? -1 : undefined} aria-label={`Play video: ${who}, ${video.domain}, ${video.label}`}>
          <img src={thumbnailFor(video)} alt="" loading="eager" fetchPriority="low" decoding="async" />
          <span className="pjiv__shade" aria-hidden="true" />
          <span className="pjiv__play" aria-hidden="true"><Play size={22} fill="currentColor" /></span>
          <span className="pjiv__info">
            <span className="pjiv__domain">{video.domain}</span>
            <strong className="pjiv__name">{who}</strong>
            <span className="pjiv__label">{video.label}</span>
          </span>
        </button>
      )}
    </article>
  );
}

export default function HearFromOurInterns() {
  const videos = INTERN_VIDEOS.filter((video) => video.youtube);
  const [playingKey, setPlayingKey] = useState(null);
  const sectionRef = useRef(null);
  const railRef = useRef(null);
  const trackRef = useRef(null);
  const [reduceMotion] = useState(prefersReducedMotion);
  const [onScreen, setOnScreen] = useState(() => typeof IntersectionObserver === "undefined");
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      setOnScreen(entry.isIntersecting);
      if (!entry.isIntersecting) setPlayingKey(null); // scrolled away: stop the video
    }, { threshold: 0.1 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    const track = trackRef.current;
    if (!rail || !track || !onScreen || playingKey || paused || reduceMotion || videos.length < 2) return undefined;

    let frame = 0;
    let previousTime = 0;
    // Browsers round scrollLeft to whole pixels, so "scrollLeft += 0.5" never moves.
    // Keep the exact position here and write it each frame.
    let position = rail.scrollLeft;
    const animate = (time) => {
      if (previousTime) {
        const elapsed = Math.min(time - previousTime, 40);
        const card = track.querySelector(".pjiv__card");
        const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
        const loopWidth = card ? (card.getBoundingClientRect().width + gap) * videos.length : 0;
        if (Math.abs(rail.scrollLeft - position) > 2) position = rail.scrollLeft; // moved by a button or swipe
        position += elapsed * 0.035;
        if (loopWidth > 0 && position >= loopWidth) position -= loopWidth;
        rail.scrollLeft = position;
      }
      previousTime = time;
      frame = window.requestAnimationFrame(animate);
    };
    frame = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frame);
  }, [onScreen, paused, playingKey, reduceMotion, videos.length]);

  const moveVideo = (direction) => {
    const rail = railRef.current;
    const track = trackRef.current;
    const firstCard = track?.querySelector(".pjiv__card");
    if (!rail || !track || !firstCard) return;

    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
    const step = firstCard.getBoundingClientRect().width + gap;
    const loopWidth = step * videos.length;
    let target = rail.scrollLeft + direction * step;
    if (target < 0) {
      rail.scrollLeft = loopWidth;
      target = loopWidth - step;
    }
    rail.scrollTo({ left: target, behavior: reduceMotion ? "auto" : "smooth" });
  };

  const renderVideo = (video, index, hidden = false) => {
    const key = `${video.youtube}-${index}`;
    return (
      <li key={key} aria-hidden={hidden || undefined}>
        <VideoCard
          video={video}
          hidden={hidden}
          playing={playingKey === key}
          onPlay={() => setPlayingKey(key)}
          onClose={() => setPlayingKey(null)}
        />
      </li>
    );
  };

  if (!videos.length) return null;
  return (
    <section ref={sectionRef} id="intern-videos" className="pjiv" aria-labelledby="pjiv-title">
      <div className="pjds-container">
        <header className="pjiv__head">
          <p className="pjds-eyebrow pjds-eyebrow--on-dark" data-reveal="up">Intern Stories</p>
          <h2 id="pjiv-title" className="pjiv__title" data-reveal="up" data-reveal-delay="1">
            {"Hear From Our "}
            <TypedPhrase tone="dark" phrases={["Interns.", "Learners.", "Builders."]} />
          </h2>
          <SectionTitleLine />
          <p className="pjiv__lead" data-reveal="up" data-reveal-delay="2">
            Real interns sharing what they built, learned and gained. Tap any video to watch it.
          </p>
        </header>
      </div>

      <div
        ref={railRef}
        className="pjiv__rail"
        role="region"
        aria-label="Intern video reviews"
        tabIndex="0"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
        }}
      >
        <ul ref={trackRef} className="pjiv__track">
          {videos.map((video, index) => renderVideo(video, index))}
          {videos.map((video, index) => renderVideo(video, index + videos.length, true))}
          {videos.map((video, index) => renderVideo(video, index + videos.length * 2, true))}
        </ul>
      </div>
      {videos.length > 1 && (
        <nav
          className="pjiv__navigation"
          aria-label="Move through intern videos"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
          }}
        >
          <button type="button" onClick={() => moveVideo(-1)} aria-label="Previous video">
            <ChevronLeft size={22} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => moveVideo(1)} aria-label="Next video">
            <ChevronRight size={22} aria-hidden="true" />
          </button>
        </nav>
      )}
    </section>
  );
}

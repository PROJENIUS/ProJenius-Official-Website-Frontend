import { useEffect, useRef, useState } from "react";
import { Play, X } from "lucide-react";

import TypedPhrase from "../../../Common/TypedPhrase/TypedPhrase.jsx";
import SectionTitleLine from "../../../Common/SectionTitleLine/SectionTitleLine.jsx";
import { INTERN_VIDEOS, embedFor, thumbnailFor } from "./internVideos.js";
import "./HearFromOurInterns.css";

/* =============================================================================
   HEAR FROM OUR INTERNS — intern video reviews from our YouTube channel
   (Internship page, after Success Stories). Videos: internVideos.js.
   - Cards glide right to left without end, like the course reviews.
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
  const [onScreen, setOnScreen] = useState(false);
  const [reduceMotion] = useState(prefersReducedMotion);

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

  if (!videos.length) return null;
  const moving = videos.length >= 3 && !reduceMotion;
  const list = moving ? [...videos, ...videos] : videos;
  const paused = !onScreen || playingKey !== null;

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

      <div className={`pjiv__rail${moving ? " is-moving" : ""}${paused ? " is-paused" : ""}`} role="region" aria-label="Intern video reviews">
        <ul className="pjiv__track" style={moving ? { "--pjiv-duration": `${videos.length * 6}s` } : undefined}>
          {list.map((video, index) => {
            const copy = moving && index >= videos.length;
            const key = `${video.youtube}-${index}`;
            return (
              <li key={key} aria-hidden={copy || undefined}>
                <VideoCard
                  video={video}
                  hidden={copy}
                  playing={playingKey === key}
                  onPlay={() => setPlayingKey(key)}
                  onClose={() => setPlayingKey(null)}
                />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

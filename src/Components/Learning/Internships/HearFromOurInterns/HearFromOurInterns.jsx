import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

import TypedPhrase from "../../../Common/TypedPhrase/TypedPhrase.jsx";
import SectionTitleLine from "../../../Common/SectionTitleLine/SectionTitleLine.jsx";
import { INTERN_VIDEOS } from "./internVideos.js";
import "./HearFromOurInterns.css";

/* =============================================================================
   HEAR FROM OUR INTERNS — intern video reviews (Internship page, after
   Success Stories). Videos: internVideos.js (our own MP4 files).
   - Every video plays muted and loops while it is on screen; the row glides
     right to left without end, like the course reviews.
   - Each card: mute / unmute and pause / play. Unmuting one video mutes the
     others and stops the row so it can be heard; muting it again lets the
     row move on.
   - The video fills its 9:16 card; name and domain sit on a soft fade.
   - "Reduce motion": still row, videos do not start by themselves.
   - Live site: hidden while there are no video files. Local development:
     generated test clips, so the layout can be checked.
   ============================================================================= */

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

function InstagramIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function VideoCard({ video, cardKey, audibleKey, setAudibleKey, hidden, autoPlay }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [userPaused, setUserPaused] = useState(!autoPlay);
  const audible = audibleKey === cardKey;
  const name = video.name?.trim() || "ProJenius Intern";

  /* Play only while on screen (saves data and battery). */
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.muted = !audible;
    if (visible && !userPaused) el.play().catch(() => {});
    else el.pause();
  }, [visible, userPaused, audible]);

  const toggleSound = () => {
    if (audible) { setAudibleKey(null); return; }
    setAudibleKey(cardKey);
    setUserPaused(false);
  };

  return (
    <article className="pjiv__card">
      <video
        ref={ref}
        className="pjiv__video"
        src={video.file}
        poster={video.poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={`${name} — ${video.domain} internship video review`}
      />
      <div className="pjiv__shade" aria-hidden="true" />
      <div className="pjiv__controls">
        <button type="button" onClick={() => setUserPaused((v) => !v)} tabIndex={hidden ? -1 : undefined} aria-label={userPaused ? `Play ${video.domain} video` : `Pause ${video.domain} video`}>
          {userPaused ? <Play size={15} fill="currentColor" aria-hidden="true" /> : <Pause size={15} fill="currentColor" aria-hidden="true" />}
        </button>
        <button type="button" onClick={toggleSound} tabIndex={hidden ? -1 : undefined} aria-pressed={audible} aria-label={audible ? `Mute ${video.domain} video` : `Unmute ${video.domain} video`}>
          {audible ? <Volume2 size={15} aria-hidden="true" /> : <VolumeX size={15} aria-hidden="true" />}
        </button>
      </div>
      <div className="pjiv__info">
        <span className="pjiv__domain">{video.domain}</span>
        <strong className="pjiv__name">{name}</strong>
        {video.instagram && (
          <a className="pjiv__ig" href={`https://www.instagram.com/reel/${encodeURIComponent(video.instagram)}/`} target="_blank" rel="noopener noreferrer" tabIndex={hidden ? -1 : undefined}>
            <InstagramIcon size={13} /> Watch on Instagram<span className="pjds-sr-only"> (opens in a new tab)</span>
          </a>
        )}
      </div>
    </article>
  );
}

export default function HearFromOurInterns() {
  const [preview, setPreview] = useState([]);
  const realVideos = INTERN_VIDEOS.filter((video) => video.file);
  useEffect(() => {
    if (!import.meta.env.DEV || realVideos.length) return undefined;
    let active = true;
    import("./previewVideos.js").then((m) => { if (active) setPreview(m.PREVIEW_VIDEOS); });
    return () => { active = false; };
  }, [realVideos.length]);

  const videos = realVideos.length ? realVideos : preview;
  const isPreview = !realVideos.length;
  const [audibleKey, setAudibleKey] = useState(null);
  const sectionRef = useRef(null);
  const [onScreen, setOnScreen] = useState(false);
  const [reduceMotion] = useState(prefersReducedMotion);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      setOnScreen(entry.isIntersecting);
      if (!entry.isIntersecting) setAudibleKey(null); // scrolled away: silence
    }, { threshold: 0.1 });
    observer.observe(section);
    return () => observer.disconnect();
  }, [videos.length]);

  if (!videos.length) return null;
  const moving = videos.length >= 3 && !reduceMotion;
  const list = moving ? [...videos, ...videos] : videos;
  const paused = !onScreen || audibleKey !== null;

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
            {isPreview
              ? "Test clips — local development only. The interns' real videos will play here."
              : "Real interns sharing what they built, learned and gained. Tap the speaker on any video to hear it."}
          </p>
        </header>
      </div>

      <div className={`pjiv__rail${moving ? " is-moving" : ""}${paused ? " is-paused" : ""}`} role="region" aria-label="Intern video reviews">
        <ul className="pjiv__track" style={moving ? { "--pjiv-duration": `${videos.length * 6}s` } : undefined}>
          {list.map((video, index) => {
            const copy = moving && index >= videos.length;
            const cardKey = `${video.file}-${index}`;
            return (
              <li key={cardKey} aria-hidden={copy || undefined}>
                <VideoCard video={video} cardKey={cardKey} audibleKey={audibleKey} setAudibleKey={setAudibleKey} hidden={copy} autoPlay={!reduceMotion} />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

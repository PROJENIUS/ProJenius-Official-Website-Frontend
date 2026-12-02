import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { MessageCircle, Phone, Send } from "lucide-react";
import { whatsappHref } from "../../../utils/whatsapp.js";
import "./MobileStickyCta.css";

/* Phones only: a bottom bar to call, WhatsApp or send an enquiry. Hidden on
   pages that already have their own form or payment bar, and until the
   visitor scrolls past the hero. */
const HIDE_ON = [/^\/contact/, /^\/services\/courses\/.+/, /^\/incubate\/apply/, /^\/services\/career-guidance/];

export default function MobileStickyCta() {
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);
  const hidden = HIDE_ON.some((re) => re.test(pathname));

  useEffect(() => {
    if (hidden) return undefined;
    /* Like the navbar: hidden while reading (scrolling down), shown when the
       visitor scrolls up, and never over the footer (it has the same
       contact options). */
    let lastY = window.scrollY;
    let frame = 0;
    let footerInView = false;
    const footer = document.querySelector("footer");
    const footerObserver = footer && typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver(([entry]) => { footerInView = entry.isIntersecting; if (footerInView) setVisible(false); }, { threshold: 0 })
      : null;
    if (footer) footerObserver?.observe(footer);
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const delta = y - lastY;
      if (Math.abs(delta) < 6) return;
      lastY = y;
      setVisible(!footerInView && y > window.innerHeight * 0.6 && delta < 0);
    };
    const onScroll = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
      footerObserver?.disconnect();
      setVisible(false);
    };
  }, [hidden, pathname]);

  if (hidden) return null;
  return (
    <nav className={`pj-sticky-cta${visible ? " is-visible" : ""}`} aria-label="Quick contact" aria-hidden={!visible}>
      <a href="tel:+918925450473" tabIndex={visible ? 0 : -1}><Phone size={18} aria-hidden="true" /> Call</a>
      <a href={whatsappHref("Hello ProJenius, I would like to know more.")} target="_blank" rel="noopener noreferrer" tabIndex={visible ? 0 : -1}>
        <MessageCircle size={18} aria-hidden="true" /> WhatsApp<span className="pjds-sr-only"> (opens in a new tab)</span>
      </a>
      <Link to="/contact#pj-contact-help" className="is-primary" tabIndex={visible ? 0 : -1}><Send size={18} aria-hidden="true" /> Enquire</Link>
    </nav>
  );
}

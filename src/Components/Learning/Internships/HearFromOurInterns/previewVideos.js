/* PREVIEW / TEST DATA — generated test clips for checking the layout only.
   Loaded ONLY in local development while there are no real video files; the
   production build never includes it. No real people or videos. */
import clip1 from "./preview/test-clip-1.mp4";
import clip2 from "./preview/test-clip-2.mp4";
import clip3 from "./preview/test-clip-3.mp4";
import clip4 from "./preview/test-clip-4.mp4";
import clip5 from "./preview/test-clip-5.mp4";

export const PREVIEW_VIDEOS = [
  { file: clip1, domain: "Full Stack Development" },
  { file: clip2, domain: "IoT" },
  { file: clip3, domain: "Cyber Security" },
  { file: clip4, domain: "Web Development" },
  { file: clip5, domain: "Visual Media Editing" },
].map((video, index) => ({ ...video, name: `Test clip ${index + 1}`, preview: true }));

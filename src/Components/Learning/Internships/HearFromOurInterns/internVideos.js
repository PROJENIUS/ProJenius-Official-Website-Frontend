/* =============================================================================
   INTERN VIDEO REVIEWS — "Hear From Our Interns" on the Internship page.
   -----------------------------------------------------------------------------
   Our YouTube videos. Each card shows the video's YouTube thumbnail; a tap
   plays it on the page (nothing loads from YouTube until then).

     youtube   the video id (from youtube.com/shorts/<id> or youtu.be/<id>)
     wide      true when the thumbnail has black bars (a 16:9 video, or a
               Short uploaded that way): zooms them away; leave out otherwise
     domain    shown as the card's tag
     name      the student's name, only when the video gives it
     label     one short line about the video (from its own title)

   Add a video: add a line here. Remove one: delete its line.
   ============================================================================= */

export const INTERN_VIDEOS = [
  { youtube: "CFjEZAxKMBQ", domain: "Web Development", name: "Bhavan Raj", label: "Web development intern review" },
  { youtube: "kwPSoBM-ASQ", wide: true, domain: "Web Development", label: "Best intern place in Madurai" },
  { youtube: "NN4fOY1sTAg", domain: "Cyber Security", label: "Practical cyber security learning" },
  { youtube: "TbGZqS0pyIk", domain: "Web Development", label: "Why I chose ProJenius after 12th" },
  { youtube: "tdvfRwJGshI", domain: "Student Testimonial", label: "Building real-world skills" },
  { youtube: "aoaUdqAZ5bk", domain: "Robotics & IoT", label: "Middleware and my own project" },
  { youtube: "aDISzUVPIj4", wide: true, domain: "Web Development Course", label: "Real student feedback" },
  { youtube: "wKDNNJn4-BQ", domain: "Web Development", label: "HTML5, CSS3, JS and a portfolio" },
  { youtube: "ffAJU0D37tI", domain: "Internship & Training", label: "My tech training experience" },
];

/* Thumbnail for a card: YouTube's small (12 KB) 4:3 image, cropped to the
   tall card by CSS; for a Short its middle is exactly the video picture. */
export const thumbnailFor = (video) => `https://i.ytimg.com/vi/${encodeURIComponent(video.youtube)}/hqdefault.jpg`;

export const embedFor = (video) =>
  `https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.youtube)}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;

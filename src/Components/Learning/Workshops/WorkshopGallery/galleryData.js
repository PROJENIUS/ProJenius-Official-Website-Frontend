/* =============================================================================
   WORKSHOP GALLERY — DATA
   -----------------------------------------------------------------------------
   PHOTOS
     The list below holds real ProJenius workshop photos already in the
     project. To add one, save it as
     src/assets/Learning/WorkshopsPage/WorkshopGallery/WorkshopGallery_<n>.webp,
     import it here and add { image, caption, place } to PHOTOS.
     caption  what is happening (shown on the tile and in the viewer)
     place    optional: college / city / date
     cropTop  optional: true hides the bottom of the photo on its tile (for
              example a GPS-camera stamp); the viewer still shows it whole

   VIDEOS
     Add YouTube videos as { youtubeId, caption, place }. youtubeId is the
     part after "v=" in a YouTube link (or after "youtu.be/" / "shorts/").
     The "Videos" filter appears only when at least one video is listed.
   ============================================================================= */

import galleryPhoto1 from "../../../../assets/Learning/WorkshopsPage/WorkshopGallery/WorkshopGallery_1.webp";
import galleryPhoto2 from "../../../../assets/Learning/WorkshopsPage/WorkshopGallery/WorkshopGallery_2.webp";
import galleryPhoto3 from "../../../../assets/Learning/WorkshopsPage/WorkshopGallery/WorkshopGallery_3.webp";
import galleryPhoto4 from "../../../../assets/Learning/WorkshopsPage/WorkshopGallery/WorkshopGallery_4.webp";
import galleryPhoto5 from "../../../../assets/Learning/WorkshopsPage/WorkshopGallery/WorkshopGallery_5.webp";
import galleryPhoto6 from "../../../../assets/Learning/WorkshopsPage/WorkshopGallery/WorkshopGallery_6.webp";

/* In the order of the Assets files: photo 1 is the big one. */
const PHOTOS = [
  { image: galleryPhoto1, caption: "Students receive recognition at a ProJenius workshop", place: "SRM, Chennai" },
  { image: galleryPhoto2, caption: "Students attend a packed ProJenius workshop auditorium", place: "GTN Arts, Dindigul" },
  { image: galleryPhoto3, caption: "Ideas wall from a ProJenius workshop" },
  { image: galleryPhoto4, caption: "Online session with students" },
  { image: galleryPhoto5, caption: "Certificate presentation at a ProJenius workshop", place: "KLNCET, Madurai", cropTop: true },
  { image: galleryPhoto6, caption: "Young learners with the ProJenius IoT Learning Kit" },
];

const VIDEOS = [
  // { youtubeId: "XXXXXXXXXXX", caption: "IoT workshop highlights", place: "College name" },
];

export const GALLERY_ITEMS = [
  ...PHOTOS.map((item) => ({ ...item, type: "photo" })),
  ...VIDEOS.map((item) => ({
    ...item,
    type: "video",
    image: `https://i.ytimg.com/vi/${item.youtubeId}/hqdefault.jpg`,
  })),
].map((item, index) => ({ ...item, id: `wg-${index}` }));

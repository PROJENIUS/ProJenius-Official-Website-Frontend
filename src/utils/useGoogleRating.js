import { useEffect, useState } from "react";
import { fetchGoogleReviews, readCachedReviews } from "../Components/About/Testimonials/googleReviews.js";

/* Live Google rating and review count for small badges (footer, Courses hero),
   so every place on the site shows the same numbers as the About reviews.
   Starts from what this browser last saw, then asks the backend once per visit. */
let pending = null;
const pick = (data) => ({
  rating: (Number(data?.rating) || 0).toFixed(1),
  count: String(Math.round(Number(data?.totalReviews) || 0)),
});

export default function useGoogleRating() {
  const [value, setValue] = useState(() => pick(typeof window === "undefined" ? null : readCachedReviews()));
  useEffect(() => {
    let active = true;
    pending ||= fetchGoogleReviews().catch(() => readCachedReviews());
    pending.then((data) => { if (active) setValue(pick(data)); });
    return () => { active = false; };
  }, []);
  return value;
}

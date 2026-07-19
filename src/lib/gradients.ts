// Shared gradient-text classes (bg-clip-text) for the two recurring brand
// treatments across the site. Keeping these as single constants means the
// brand colors only ever need to change in one place, instead of drifting
// out of sync the way the case-study pages' "Other Projects." heading had
// (TVS Racing was missing the middle stop that Royal Enfield and Rumble had).

// Full 3-stop brand gradient (teal → yellow-green → green) — used for the
// site's highest-impact accents: the homepage hero name, "My Projects.", and
// each case-study page's own "Other Projects." callout.
export const brandGradient =
  "bg-gradient-to-r from-[#56b4d3] from-[1.359%] via-[#defc97] via-[46.177%] to-[#348f50] to-[92.427%] bg-clip-text text-transparent";

// Simpler 2-stop version (teal → green, no yellow-green midpoint) — used for
// the "Story."/"...focused on" sub-headings on the homepage, where the full
// 3-stop treatment would be too busy for body-adjacent copy.
export const brandGradientSubtle =
  "bg-gradient-to-r from-[#56b4d3] from-[1.359%] to-[#348f50] to-[92.427%] bg-clip-text text-transparent";

// Case-study page accent gradient (light blue → dusty pink) — used for every
// major section heading ("Problem Definition", "The Process", etc.) across
// the three project pages.
export const caseStudyGradient =
  "bg-gradient-to-r from-[#8bddfe] to-[#edc1b8] bg-clip-text text-transparent";

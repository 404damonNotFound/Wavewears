/* Dedicated Reviews page — self-contained, does not touch site.js.
   Note: site.js already has its own small "REVIEWS" array + renderReviews()
   for the homepage teaser section. This file is intentionally separate and
   uses different names (PAGE_REVIEWS, renderReviewsPage, etc.) so both
   files can be loaded on the same page without clashing.
   Images only — no name/rating/text, per request. */

const PAGE_REVIEWS = [
  "images/reviews/review1.jpeg",
  "images/reviews/review2.jpeg",
  "images/reviews/review3.jpeg",
  "images/reviews/review4.jpeg",
  "images/reviews/review5.jpeg",
  "images/reviews/review6.png",
  "images/reviews/review7.png",
  "images/reviews/review8.png",
  "images/reviews/review9.png",
  "images/reviews/review10.png",
  
  ,
];

/* Renders every screenshot in PAGE_REVIEWS into the #reviews-page-grid
   container as a fixed 3-column grid (see .reviews-page-grid in style.css). */
function renderReviewsPage() {
  const grid = document.getElementById("reviews-page-grid");
  if (!grid || PAGE_REVIEWS.length === 0) return;

  grid.innerHTML = "";
  PAGE_REVIEWS.forEach((src, i) => {
    const img = document.createElement("img");
    img.className = "review-thumb";
    img.src = src;
    img.alt = "Customer review screenshot";
    img.onclick = () => openPageReviewLightbox(i);
    grid.appendChild(img);
  });
}

/* Lightbox for review screenshots — separate from site.js's version so
   it always looks up PAGE_REVIEWS, not site.js's REVIEWS. Reuses the same
   #review-lightbox CSS already defined in style.css. */
function initPageReviewLightbox() {
  if (document.getElementById("review-lightbox")) return;
  const mount = document.createElement("div");
  mount.innerHTML = `
    <div id="review-lightbox" onclick="closePageReviewLightbox(event)">
      <img id="review-lightbox-img" src="" alt="Review screenshot, full size">
      <button id="review-lightbox-close" onclick="closePageReviewLightbox(event)">&times;</button>
    </div>
  `;
  document.body.appendChild(mount.firstElementChild);
}

function openPageReviewLightbox(index) {
  initPageReviewLightbox();
  const src = PAGE_REVIEWS[index];
  if (!src) return;
  document.getElementById("review-lightbox-img").src = src;
  document.getElementById("review-lightbox").classList.add("open");
}

function closePageReviewLightbox(e) {
  if (e.target.id === "review-lightbox" || e.target.id === "review-lightbox-close") {
    document.getElementById("review-lightbox").classList.remove("open");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const page = document.querySelector(".watch-page");

  if (page) {
    page.classList.add("watch-ready");
  }

  document.querySelectorAll(".watch-media video").forEach((video) => {
    video.addEventListener("error", () => {
      video.setAttribute("aria-label", "Video unavailable");
    });
  });
});

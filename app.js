const scrollBtn = document.getElementById("scroll-to-top-btn");

scrollBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

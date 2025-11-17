document.querySelectorAll(".download-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    alert("Download button clicked!");
  });
});

document.querySelector(".update-btn").addEventListener("click", () => {
  alert("Redirecting to browser update instructions.");
});

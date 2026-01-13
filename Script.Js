document.addEventListener("DOMContentLoaded", () => {
  const followBtn = document.getElementById("followBtn");
  const followersEl = document.getElementById("followers");
  const aboutText = document.getElementById("aboutText");
  const readMoreBtn = document.getElementById("readMoreBtn");

  /* ===== FOLLOW STATE (PERSISTENT) ===== */
  let followed = localStorage.getItem("followed") === "true";
  let followers = Number(followersEl.textContent);

  function renderFollow() {
    if (followed) {
      followBtn.textContent = "Following";
      followBtn.classList.add("following");
    } else {
      followBtn.textContent = "Follow";
      followBtn.classList.remove("following");
    }
  }

  renderFollow();

  followBtn.addEventListener("click", () => {
    followed = !followed;
    localStorage.setItem("followed", followed);

    followers += followed ? 1 : -1;
    followersEl.textContent = followers;

    renderFollow();
  });

  /* ===== ABOUT: PROGRESSIVE DISCLOSURE ===== */
  let expanded = false;

  readMoreBtn.addEventListener("click", () => {
    expanded = !expanded;

    aboutText.classList.toggle("collapsed", !expanded);
    readMoreBtn.textContent = expanded ? "Show less" : "Read more";
  });
});

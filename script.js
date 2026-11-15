document.querySelectorAll(".copy").forEach(button => {
  button.addEventListener("click", async () => {
    const target = document.getElementById(button.dataset.copy);
    const text = target.innerText;
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = "Copied!";
    } catch {
      button.textContent = "Select code";
    }
    window.setTimeout(() => button.textContent = "Copy", 1300);
  });
});

const replay = document.getElementById("replay");
const cards = [...document.querySelectorAll(".example-card")];
replay.addEventListener("click", () => {
  cards.forEach(card => {
    card.classList.add("replay-once");
    const demo = card.querySelector(".demo-box");
    demo.style.animation = "none";
    void demo.offsetWidth;
    demo.style.animation = "";
  });
  replay.textContent = "Replayed ✓";
  window.setTimeout(() => replay.textContent = "Replay animations ↻", 1300);
});

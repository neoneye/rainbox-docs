// The page Screenshots: a click on a picture shows it large with its description, and the arrows go to the others.
// Without this script the pictures are shown in the page, and nothing else is missing.
(() => {
  const shots = [...document.querySelectorAll(".screenshot")];
  if (!shots.length) return;

  const dialog = document.createElement("dialog");
  dialog.className = "screenshot-viewer md-typeset";
  dialog.innerHTML = `
    <a target="_blank" title="Open the picture by itself"><img alt=""></a>
    <div class="screenshot-viewer__bar">
      <button type="button" data-step="-1" aria-label="Previous screenshot">←</button>
      <div class="screenshot-viewer__text" aria-live="polite"><strong></strong><p></p></div>
      <button type="button" data-step="1" aria-label="Next screenshot">→</button>
      <button type="button" data-close autofocus aria-label="Close">✕</button>
    </div>`;
  document.body.append(dialog);

  const link = dialog.querySelector("a");
  const picture = dialog.querySelector("img");
  const title = dialog.querySelector("strong");
  const text = dialog.querySelector("p");
  const steps = [...dialog.querySelectorAll("[data-step]")];
  let current = 0;

  function show(index) {
    if (index < 0 || index >= shots.length) return;
    current = index;
    const image = shots[index].querySelector("img");
    link.href = picture.src = image.src;
    picture.alt = image.alt;
    title.textContent = shots[index].querySelector("h3").firstChild.textContent;
    text.textContent = shots[index].querySelector("h3 ~ p").textContent;
    for (const button of steps) button.disabled = !shots[index + Number(button.dataset.step)];
  }

  shots.forEach((shot, index) => {
    const image = shot.querySelector("img");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "screenshot__open";
    button.title = "Show it large";
    image.replaceWith(button);
    button.append(image);
    button.addEventListener("click", () => {
      show(index);
      dialog.showModal();
    });
  });

  dialog.addEventListener("click", (event) => {
    const step = event.target.closest("[data-step]");
    if (step) show(current + Number(step.dataset.step));
    else if (event.target === dialog || event.target.closest("[data-close]")) dialog.close();
  });
  document.addEventListener("keydown", (event) => {
    if (!dialog.open) return;
    if (event.key === "ArrowLeft") show(current - 1);
    else if (event.key === "ArrowRight") show(current + 1);
    else return;
    event.preventDefault();
  });
})();

export function initCardFlip(card: HTMLElement) {
  const front = card.querySelector<HTMLElement>(".catalog-card-front");
  const back = card.querySelector<HTMLElement>(".catalog-card-back");
  const showIngredientsButton = front?.querySelector<HTMLButtonElement>(
    ".catalog-card-show-ingredients",
  );
  const backButton = back?.querySelector<HTMLButtonElement>(
    ".catalog-card-show-front",
  );

  if (!front || !back || !showIngredientsButton || !backButton) return;

  const setFlipped = (isFlipped: boolean) => {
    const visibleSide = isFlipped ? back : front;
    const hiddenSide = isFlipped ? front : back;
    const nextButton = isFlipped ? backButton : showIngredientsButton;

    card.classList.toggle("is-flipped", isFlipped);
    visibleSide.inert = false;
    nextButton.focus({ preventScroll: true });
    hiddenSide.inert = true;
  };

  showIngredientsButton.addEventListener("click", () => setFlipped(true));
  backButton.addEventListener("click", () => setFlipped(false));
  showIngredientsButton.disabled = false;
  backButton.disabled = false;
}

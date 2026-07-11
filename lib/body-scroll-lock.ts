let lockedScrollY: number | null = null;

export function lockBodyScrollAt(scrollY: number) {
  if (lockedScrollY !== null) return;

  lockedScrollY = scrollY;
  const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

  document.documentElement.style.overflow = "hidden";
  document.body.style.position = "fixed";
  document.body.style.top = `-${scrollY}px`;
  document.body.style.left = "0";
  document.body.style.right = "0";
  document.body.style.width = "100%";

  if (scrollbarWidth > 0) {
    document.body.style.paddingRight = `${scrollbarWidth}px`;
  }
}

export function unlockBodyScroll() {
  if (lockedScrollY === null) return;

  const scrollY = lockedScrollY;
  lockedScrollY = null;

  document.body.style.position = "";
  document.body.style.top = "";
  document.body.style.left = "";
  document.body.style.right = "";
  document.body.style.width = "";
  document.body.style.paddingRight = "";
  document.documentElement.style.overflow = "";

  requestAnimationFrame(() => {
    window.scrollTo({ top: scrollY, left: 0, behavior: "instant" as ScrollBehavior });
  });
}

export function isBodyScrollLocked() {
  return lockedScrollY !== null;
}

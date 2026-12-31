/**
 * One button style for the whole site: same height, padding, lowercase label,
 * and lift on hover. Add OUTLINE or a FILLED_* for the colours.
 */
export const BUTTON =
  "inline-flex h-12 shrink-0 cursor-pointer items-center justify-center border border-ink px-6 text-[16px] lowercase transition duration-200 hover:-translate-y-0.5 hover:shadow-button active:translate-y-0 active:shadow-none lg:h-[max(calc(56*var(--u)),44px)] lg:px-[max(calc(32*var(--u)),20px)] lg:text-[length:max(calc(18*var(--u)),14px)]";
export const OUTLINE = "bg-paper text-black hover:bg-white";
/** Follows the word picked in the home hero. */
export const FILLED_ACCENT = "bg-(--accent) text-(--on-accent)";
export const FILLED_NAVY = "bg-navy text-mist";

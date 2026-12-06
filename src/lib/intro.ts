const KEY = 'riwas-intro-seen';

function alreadySeen(): boolean {
  try {
    return sessionStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
}

// Decided once per page load: the curtain plays on the first visit of a session only.
let pending = !alreadySeen();

export function isIntroPending(): boolean {
  return pending;
}

export function finishIntro(): void {
  pending = false;
  try {
    sessionStorage.setItem(KEY, '1');
  } catch {
    /* storage unavailable: ignore */
  }
}

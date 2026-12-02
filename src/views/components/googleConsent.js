const storageKey = 'mazat-google-consent';
const banner = document.querySelector('[data-google-consent-banner]');

function readChoice() {
  try {
    const value = window.localStorage.getItem(storageKey);
    return value === 'accepted' || value === 'denied' ? value : null;
  } catch {
    return null;
  }
}

function announce(choice) {
  document.documentElement.dataset.googleConsent = choice;
  document.dispatchEvent(
    new CustomEvent('google-consent-change', {
      detail: { choice, accepted: choice === 'accepted' },
    }),
  );
}

function showBanner() {
  if (!banner) return;
  banner.hidden = false;
  banner.querySelector('[data-google-consent-accept]')?.focus();
}

function saveChoice(choice) {
  try {
    window.localStorage.setItem(storageKey, choice);
  } catch {
    /* The page remains usable when local preference storage is unavailable. */
  }
  if (banner) banner.hidden = true;
  announce(choice);
}

const initialChoice = readChoice();
if (initialChoice) announce(initialChoice);
else showBanner();

for (const button of document.querySelectorAll('[data-google-consent-accept]'))
  button.addEventListener('click', () => saveChoice('accepted'));

for (const button of document.querySelectorAll('[data-google-consent-deny]'))
  button.addEventListener('click', () => saveChoice('denied'));

document.addEventListener('google-consent-open', showBanner);

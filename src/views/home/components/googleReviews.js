// Keep the API's original wording and attribution. Never persist reviews locally.
const googleIconUrl =
  'https://www.gstatic.com/images/branding/product/1x/gsa_48dp.png';
export function selectFiveStarReviews(reviews) {
  return reviews
    .filter(
      (review) => review.rating === 5 && review.authorAttribution?.displayName,
    )
    .sort((a, b) => timestamp(b) - timestamp(a));
}
function timestamp(review) {
  const value = review.publishTime?.getTime();
  return value && Number.isFinite(value) ? value : 0;
}
function appendLink(parent, text, url) {
  if (!url) return;
  try {
    const safe = new URL(url);
    if (safe.protocol !== 'https:') return;
    const link = document.createElement('a');
    link.href = safe.href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-description', 'S’ouvre dans un nouvel onglet');
    link.textContent = text;
    link.className = 'underline underline-offset-4';
    parent.append(link);
  } catch {
    /* Keep malformed third-party links out of the DOM. */
  }
}
for (const root of document.querySelectorAll('[data-google-reviews]')) {
  const content = root.querySelector('[data-google-reviews-content]');
  const gate = root.querySelector('[data-google-reviews-gate]');
  const status = root.querySelector('[data-reviews-status]');
  const list = root.querySelector('[data-reviews-list]');
  const template = root.querySelector('[data-review-template]');
  const dialog = root.querySelector('[data-review-dialog]');
  const fullReview = dialog.querySelector('[data-review-full]');
  const excerpts = new ResizeObserver((entries) => {
    for (const { target } of entries) {
      if (!target.clientHeight) continue;
      target.toggleAttribute(
        'data-truncated',
        target.scrollHeight > target.clientHeight,
      );
    }
  });
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom
    )
      dialog.close();
  });
  let rendered = false;
  let visible = false;
  let accepted = false;
  function maybeRenderReviews() {
    if (accepted && visible) void renderReviews();
  }
  const visibilityObserver =
    'IntersectionObserver' in window
      ? new IntersectionObserver((entries, observer) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          visible = true;
          observer.disconnect();
          maybeRenderReviews();
        })
      : undefined;
  function setAvailability(accepted) {
    content?.toggleAttribute('inert', !accepted);
    content?.setAttribute('aria-hidden', String(!accepted));
    if (gate) gate.hidden = accepted;
  }
  async function renderReviews() {
    if (rendered || !accepted || !visible) return;
    rendered = true;
    setAvailability(true);
    for (const icon of root.querySelectorAll('[data-google-review-icon]'))
      icon.src = googleIconUrl;
    if (!root.dataset.apiKey) {
      status.textContent =
        'Les avis sont disponibles directement sur Google Maps.';
      return;
    }
    status.textContent = 'Chargement des avis Google…';
    let timeout;
    try {
      const { loadPlaces } =
        await import('../../../integrations/google/maps.js');
      const place = await Promise.race([
        (async () => {
          const { Place } = await loadPlaces(root.dataset.apiKey);
          const result = new Place({
            id: root.dataset.placeId,
            requestedLanguage: 'fr',
          });
          await result.fetchFields({ fields: ['reviews', 'attributions'] });
          return result;
        })(),
        new Promise((_, reject) => {
          timeout = setTimeout(
            () => reject(new Error('Reviews timeout')),
            20000,
          );
        }),
      ]);
      list.replaceChildren();
      for (const review of selectFiveStarReviews(place.reviews || [])) {
        const card = template.content.firstElementChild.cloneNode(true);
        const author = card.querySelector('[data-review-author]');
        author.textContent = review.authorAttribution.displayName;
        if (review.authorAttribution?.uri) {
          const holder = document.createElement('span');
          appendLink(
            holder,
            review.authorAttribution.displayName,
            review.authorAttribution.uri,
          );
          holder.querySelector('a')?.classList.remove('underline');
          if (holder.childNodes.length) author.replaceChildren(holder);
        }
        const text = card.querySelector('[data-review-text]');
        text.textContent = review.originalText ?? review.text ?? '';
        const language = review.originalText
          ? review.originalTextLanguageCode
          : review.textLanguageCode;
        if (language) text.lang = language;
        if (
          !review.originalText &&
          review.text &&
          review.originalTextLanguageCode &&
          review.textLanguageCode !== review.originalTextLanguageCode
        ) {
          const notice = document.createElement('p');
          notice.textContent = 'Traduit par Google';
          text.after(notice);
        }
        if (timestamp(review))
          card.querySelector('[data-review-date]').textContent =
            new Intl.DateTimeFormat('fr-FR', {
              dateStyle: 'long',
              timeZone: 'Europe/Paris',
            }).format(review.publishTime);
        if (review.visitDateYear && review.visitDateMonth !== undefined)
          card.querySelector('[data-review-visit]').textContent =
            `Visite : ${new Intl.DateTimeFormat('fr-FR', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(Date.UTC(review.visitDateYear, review.visitDateMonth, 1)))}`;
        const links = card.querySelector('[data-review-links]');
        appendLink(links, 'Voir l’avis sur Google', review.googleMapsURI);
        appendLink(links, 'Signaler cet avis', review.flagContentURI);
        const more = card.querySelector('[data-review-more]');
        more.setAttribute(
          'aria-label',
          `Voir + : avis complet de ${review.authorAttribution.displayName}`,
        );
        more.addEventListener('click', () => {
          const complete = card.cloneNode(true);
          complete.querySelector('[data-review-more]')?.remove();
          complete.querySelector('[data-review-details]').hidden = false;
          fullReview.replaceChildren(complete);
          dialog.showModal();
          dialog.scrollTop = 0;
        });
        list.append(card);
        excerpts.observe(text);
      }
      const attributions = root.querySelector('[data-reviews-attributions]');
      for (const attribution of place.attributions || [])
        appendLink(attributions, attribution.provider, attribution.providerURI);
      status.textContent = list.childElementCount
        ? ''
        : 'Aucun avis 5 étoiles dans la sélection retournée par Google. Consultez tous les avis sur Google Maps.';
    } catch {
      list.replaceChildren();
      status.textContent =
        'Les avis ne peuvent pas être chargés pour le moment. Consultez-les directement sur Google Maps.';
    } finally {
      clearTimeout(timeout);
    }
  }
  function handleConsent(event) {
    accepted = event.detail?.accepted === true;
    setAvailability(accepted);
    maybeRenderReviews();
  }
  visibilityObserver?.observe(root);
  if (!visibilityObserver) visible = true;
  document.addEventListener('google-consent-change', handleConsent);
  try {
    const choice =
      document.documentElement.dataset.googleConsent ||
      window.localStorage.getItem('mazat-google-consent');
    accepted = choice === 'accepted';
    setAvailability(accepted);
    maybeRenderReviews();
  } catch {
    accepted = false;
    setAvailability(false);
  }
}

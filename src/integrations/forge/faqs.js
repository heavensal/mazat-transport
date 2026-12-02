function isForgeFaq(faq) {
  return (
    faq &&
    typeof faq === 'object' &&
    typeof faq.question === 'string' &&
    faq.question.trim() &&
    typeof faq.answer === 'string' &&
    faq.answer.trim() &&
    faq.locale === 'fr'
  );
}

export async function getForgeFaqs(locale = 'fr') {
  if (import.meta.env.FORGE_FAQ_ENABLED !== 'true') return [];

  const token = import.meta.env.FORGE_API_TOKEN;
  if (!token) return [];

  try {
    const baseUrl = import.meta.env.FORGE_URL || 'https://forge.1344.fr/api/v1';
    const response = await fetch(
      `${baseUrl.replace(/\/$/, '')}/faqs?locale=${encodeURIComponent(locale)}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
        },
        signal: AbortSignal.timeout(10000),
      },
    );
    const payload = response.ok ? await response.json() : null;
    const faqs =
      payload &&
      typeof payload === 'object' &&
      !Array.isArray(payload) &&
      Array.isArray(payload.data) &&
      (!payload.locale || payload.locale === locale)
        ? payload.data
        : null;

    if (faqs?.every(isForgeFaq)) {
      return faqs.sort(
        (a, b) => Number(a.position || 0) - Number(b.position || 0),
      );
    }
    if (payload !== null)
      console.warn('[Forge FAQ] Invalid response; using local FAQ.');
  } catch (error) {
    console.warn(
      `[Forge FAQ] Import unavailable: ${error instanceof Error ? error.message : 'unknown error'}`,
    );
  }

  return [];
}

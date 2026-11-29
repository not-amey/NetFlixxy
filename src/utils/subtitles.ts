export interface SubtitleTrackInfo {
  id?: string;
  index?: number;
  language?: string;
  label?: string;
  title?: string;
  path?: string;
  isForced?: boolean;
  isDefault?: boolean;
}

export interface SeriesSubtitlePref {
  off: boolean;
  language?: string;
  label?: string;
  title?: string;
}

/**
 * Checks whether a subtitle track matches the remembered series subtitle preference.
 */
export function matchesSubtitlePreference(
  sub: SubtitleTrackInfo,
  pref: SeriesSubtitlePref
): boolean {
  if (!sub || !pref || pref.off) return false;

  const subLang = (sub.language || '').toLowerCase().trim();
  const prefLang = (pref.language || '').toLowerCase().trim();

  // If language code matches (e.g. 'eng' === 'eng', 'en' === 'en')
  if (subLang && prefLang && subLang !== 'und' && prefLang !== 'und') {
    if (subLang === prefLang) return true;
    if (subLang.slice(0, 2) === prefLang.slice(0, 2)) return true;
  }

  // If label matches (e.g. "English" === "English")
  const subLabel = (sub.label || '').toLowerCase().trim();
  const prefLabel = (pref.label || '').toLowerCase().trim();
  if (subLabel && prefLabel && subLabel === prefLabel) return true;

  // If title matches
  const subTitle = (sub.title || '').toLowerCase().trim();
  const prefTitle = (pref.title || '').toLowerCase().trim();
  if (subTitle && prefTitle && subTitle === prefTitle) return true;

  // Partial match: e.g. "English [CC]" vs "English"
  if (prefLabel && subLabel && prefLabel.length >= 3) {
    if (subLabel.includes(prefLabel) || prefLabel.includes(subLabel)) return true;
  }

  return false;
}

export function getSeriesSubtitlePref(seriesId: string): SeriesSubtitlePref | null {
  if (!seriesId) return null;
  try {
    const raw = localStorage.getItem(`series_sub_pref_${seriesId}`);
    if (raw) return JSON.parse(raw);
  } catch {}
  return null;
}

export function saveSeriesSubtitlePref(seriesId: string, pref: SeriesSubtitlePref): void {
  if (!seriesId) return;
  try {
    localStorage.setItem(`series_sub_pref_${seriesId}`, JSON.stringify(pref));
  } catch {}
}

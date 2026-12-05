import { weddingConfig } from '../data/weddingConfig';

export function getPublicInvitationUrl(): string {
  if (weddingConfig.sharing.siteUrl) {
    return weddingConfig.sharing.siteUrl;
  }
  if (typeof window !== 'undefined') {
    return window.location.origin + window.location.pathname;
  }
  return '';
}

export function getInvitationShareText(): string {
  const { groomName, brideName } = weddingConfig.couple;
  const { displayDate } = weddingConfig.invitation;
  return `${groomName} & ${brideName} — Wedding Invitation (${displayDate}). ${weddingConfig.sharing.whatsappIntro}`;
}

export type ShareOutcome = 'shared' | 'copied' | 'cancelled' | 'failed';

export async function shareInvitation(): Promise<ShareOutcome> {
  const url = getPublicInvitationUrl();
  const title = `${weddingConfig.couple.groomName} & ${weddingConfig.couple.brideName} — Wedding Invitation`;
  const text = getInvitationShareText();

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({ title, text, url });
      return 'shared';
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        return 'cancelled';
      }
      // Fall through to clipboard copy if Web Share failed
    }
  }

  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(url);
      return 'copied';
    } catch {
      return 'failed';
    }
  }

  return 'failed';
}

export function getWhatsAppShareHref(): string {
  const url = getPublicInvitationUrl();
  const message = `${getInvitationShareText()} ${url}`.trim();
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

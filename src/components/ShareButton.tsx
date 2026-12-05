import { useState } from 'react';
import { Check, MessageCircle, Share2 } from 'lucide-react';
import { getWhatsAppShareHref, shareInvitation } from '../lib/share';

export function ShareButton() {
  const [statusLabel, setStatusLabel] = useState<'idle' | 'copied' | 'shared' | 'error'>(
    'idle'
  );

  const handleShare = async () => {
    const outcome = await shareInvitation();
    if (outcome === 'copied') {
      setStatusLabel('copied');
      window.setTimeout(() => setStatusLabel('idle'), 2600);
    } else if (outcome === 'shared') {
      setStatusLabel('shared');
      window.setTimeout(() => setStatusLabel('idle'), 2600);
    } else if (outcome === 'failed') {
      setStatusLabel('error');
      window.setTimeout(() => setStatusLabel('idle'), 2600);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
      <button
        type="button"
        onClick={handleShare}
        className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-wine bg-wine px-6 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-wine-dark sm:w-auto"
      >
        {statusLabel === 'copied' || statusLabel === 'shared' ? (
          <>
            <Check className="h-4 w-4" aria-hidden="true" />
            <span>{statusLabel === 'copied' ? 'Link Copied' : 'Invitation Shared'}</span>
          </>
        ) : (
          <>
            <Share2 className="h-4 w-4" aria-hidden="true" />
            <span>
              {statusLabel === 'error' ? 'Copy URL from Address Bar' : 'Share Invitation'}
            </span>
          </>
        )}
      </button>

      <a
        href={getWhatsAppShareHref()}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-gold/65 bg-ivory px-6 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-wine transition-colors hover:bg-beige/65 sm:w-auto"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        <span>Share on WhatsApp</span>
      </a>
    </div>
  );
}

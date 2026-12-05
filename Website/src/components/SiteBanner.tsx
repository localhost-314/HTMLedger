import { useRef, useState } from 'react';

interface Banner { message: string; type: 'info' | 'warning' | 'success'; linkUrl?: string; linkText?: string; }

const DISMISS_KEY = 'banner-dismissed-archived';
const CSS_VAR = '--banner-h';

const ARCHIVED_BANNER: Banner = {
  message: 'This project is no longer actively maintained.',
  type: 'warning',
  linkUrl: 'https://github.com/localhost-314/HTMLedger',
  linkText: 'View on GitHub',
};

export default function SiteBanner() {
  const [visible, setVisible] = useState(() => sessionStorage.getItem(DISMISS_KEY) !== '1');
  const banner = ARCHIVED_BANNER;
  const ref = useRef<HTMLDivElement>(null);

  function dismiss() {
    sessionStorage.setItem(DISMISS_KEY, '1');
    setVisible(false);
    document.documentElement.style.removeProperty(CSS_VAR);
  }

  if (!visible || !banner) return null;

  return (
    <div ref={ref} className={`site-banner site-banner--${banner.type}`}>
      <span className="site-banner-msg">
        {banner.message}
        {banner.linkUrl && (
          <a href={banner.linkUrl} className="site-banner-link" target="_blank" rel="noopener noreferrer">
            {banner.linkText || 'Learn more'}
          </a>
        )}
      </span>
      <button className="site-banner-close" onClick={dismiss} aria-label="Dismiss">✕</button>
    </div>
  );
}

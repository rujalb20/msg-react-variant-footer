
import { useState } from 'react';
/**
 * Responsive, configurable site footer supporting multiple layout variants and color themes.
 *
 * @param {Object} props - Component props.
 * @param {'simple' | 'columns' | 'centred'} [props.variant='simple'] - Layout variant to render ('simple', 'columns', or 'centred').
 * @param {'light' | 'dark'} [props.theme='light'] - Color theme applied to the footer ('light' or 'dark').
 * @param {Object} [props.config={}] - Configuration object containing brand details, navigation columns, social links, newsletter settings, and legal information.
 * @returns {JSX.Element} The rendered site footer element.
 */

export default function SiteFooter({ variant = 'simple', theme = 'light', config = {} }) {
    const safeConfig = config || {};
  const brand = safeConfig.brand || {};
  const navigationColumns = safeConfig.navigationColumns || [];
  const socialLinks = safeConfig.socialLinks || [];
  const newsletter = safeConfig.newsletter || null;
  const legal = safeConfig.legal || {};
  const brandName = brand.name || 'Company Name';
  const brandLogo = brand.logoText || brandName;
  const brandDescription = brand.description || '';
  const [email, setEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);
  const [openColumns, setOpenColumns] = useState({});
  const toggleColumn = (title) => {
    setOpenColumns((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };
  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (!isValidEmail) {
      setNewsletterError(newsletter?.errorMessage || 'Please enter a valid email address.');
      setNewsletterSuccess(false);
      return;
    }
    setNewsletterError('');
    setNewsletterSuccess(true);
    setEmail('');
  };
    const legalLinks = legal.links || [];
  const legalCopyright =
    legal.copyright || `© ${new Date().getFullYear()} ${brandName}. All rights reserved.`;
      const simpleNavLinks = navigationColumns.flatMap((column) => column?.links || []);
  const renderSimpleLayout = () => (
    <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
      {/* Brand */}
      <div className="text-center md:text-left">
        <div className="font-bold text-lg">{brandLogo}</div>
        {brandDescription && (
          <p className="text-xs opacity-75 mt-1 max-w-xs">{brandDescription}</p>
        )}
      </div>
      {/* Navigation */}
      {simpleNavLinks.length > 0 && (
        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap justify-center gap-6 text-sm">
            {simpleNavLinks.map((link) => (
              <li key={`${link.label}-${link.href}`}>
                <a href={link.href} className="hover:underline">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      {/* Socials */}
      {socialLinks.length > 0 && (
        <div className="flex items-center gap-4 text-sm">
          {socialLinks.map((social) => (
            <a
              key={social.platform}
              href={social.href}
              aria-label={social.ariaLabel || social.platform}
              className="hover:underline"
            >
              {social.platform}
            </a>
          ))}
        </div>
      )}
    </div>
  );
    const renderColumnsLayout = () => (
    <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
        {/* Brand */}
        <div>
          <div className="font-bold text-xl">{brandLogo}</div>
          {brandDescription && (
            <p className="mt-3 text-sm opacity-80 max-w-sm">{brandDescription}</p>
          )}
        </div>
    
                {/* Navigation Columns */}
        {navigationColumns.filter(Boolean).map((column) => {
          const isOpen = !!openColumns[column.title];

          return (
            <div key={column.title}>
              {/* Mobile clickable heading button (< 768px) */}
              <button
                type="button"
                onClick={() => toggleColumn(column.title)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between md:hidden font-semibold text-sm uppercase tracking-wider py-2"
              >
                <span>{column.title}</span>
                <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
              </button>

              {/* Desktop static heading (>= 768px) */}
              <h3 className="hidden md:block font-semibold text-sm uppercase tracking-wider mb-3">
                {column.title}
              </h3>

              {/* Collapsible on mobile, always visible at >= 768px */}
              <ul
                className={`${
                  isOpen ? 'block' : 'hidden'
                } md:block space-y-2 text-sm mt-2 md:mt-0`}
              >
                {(column.links || []).map((link) => (
                  <li key={`${column.title}-${link.label}`}>
                    <a
                      href={link.href}
                      className="hover:underline opacity-85 hover:opacity-100"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}

      </div>

      {/* Newsletter */}
      {newsletter && (
        <div className="mt-10 pt-8 border-t border-current/15 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <h3 className="font-semibold text-base">
              {newsletter.heading || 'Subscribe to our newsletter'}
            </h3>
            {newsletter.description && (
              <p className="text-sm opacity-80 mt-1">{newsletter.description}</p>
            )}
          </div>

          <div className="w-full lg:w-auto">
            <form
              onSubmit={handleNewsletterSubmit}
              noValidate
              className="flex flex-col sm:flex-row gap-3"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label={newsletter.placeholder || 'Email address'}
                placeholder={newsletter.placeholder || 'Enter your email'}
                className="px-4 py-2 rounded border border-current/25 bg-transparent text-sm focus:outline-none focus:border-violet-accent"
              />
              <button
                type="submit"
                className="px-5 py-2 rounded bg-violet-accent text-white text-sm font-medium hover:opacity-90"
              >
                {newsletter.buttonText || 'Subscribe'}
              </button>
            </form>

            {newsletterError && (
              <p className="mt-2 text-xs text-rose-500" role="alert">
                {newsletterError}
              </p>
            )}

            {newsletterSuccess && (
              <p className="mt-2 text-xs text-emerald-500" role="status">
                {newsletter.successMessage || 'Thanks for subscribing!'}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
    const renderCentredLayout = () => (
    <div className="max-w-4xl mx-auto px-6 py-12 text-center flex flex-col items-center gap-8">
      {/* Brand: Logo and description */}
      <div className="flex flex-col items-center">
        <div className="font-bold text-xl">{brandLogo}</div>
        {brandDescription && (
          <p className="mt-2 text-sm max-w-md opacity-80">{brandDescription}</p>
        )}
      </div>
      {/* Navigation links */}
      {simpleNavLinks.length > 0 && (
        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap justify-center gap-6 text-sm">
            {simpleNavLinks.map((link) => (
              <li key={`centred-${link.label}-${link.href}`}>
                <a href={link.href} className="hover:underline">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      {/* Social links */}
      {socialLinks.length > 0 && (
        <ul className="flex flex-wrap justify-center gap-6 text-sm">
          {socialLinks.map((social) => (
            <li key={social.platform}>
              <a
                href={social.href}
                aria-label={social.ariaLabel || social.platform}
                className="hover:underline"
              >
                {social.platform}
              </a>
            </li>
          ))}
        </ul>
      )}
      {/* Legal links and copyright */}
      <div className="w-full pt-6 border-t border-current/15 flex flex-col items-center gap-3 text-xs opacity-80">
        {legalLinks.length > 0 && (
          <ul className="flex flex-wrap justify-center gap-5">
            {legalLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="hover:underline">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        )}
        <p>{legalCopyright}</p>
      </div>
    </div>
  );
  const renderFooterLayout = () => {
    switch (variant) {
        case 'simple':
            return renderSimpleLayout();
            case 'columns':
                return renderColumnsLayout();
                case 'centred':
                    return renderCentredLayout();
                    default:
                        return renderSimpleLayout();
    }
  };

    return (
        <footer
        className={
            theme === 'dark'
            ? 'bg-navy text-white border-t border-white/10'
            : 'bg-slate-100 text-navy border-t border-navy/10'
        }
        >
            {renderFooterLayout()}
        </footer>
    );
}

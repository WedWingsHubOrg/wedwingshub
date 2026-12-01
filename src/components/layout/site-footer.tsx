import Link from "next/link";
import {
  SITE_NAVIGATION_LINKS,
  SOCIAL_MEDIA_LINKS,
  STUDIO_CONTACT_DETAILS,
  STUDIO_NAME,
  STUDIO_TAGLINE,
} from "@/services/studio-profile-service";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer__columns">
        <div>
          <p className="site-footer__wordmark">{STUDIO_NAME}</p>
          <p className="site-footer__tagline">{STUDIO_TAGLINE}</p>
        </div>

        <div>
          <p className="eyebrow-label">Explore</p>
          <ul className="site-footer__list">
            {SITE_NAVIGATION_LINKS.map((navigationLink) => (
              <li key={navigationLink.linkHref}>
                <Link href={navigationLink.linkHref}>{navigationLink.linkLabel}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow-label">Follow</p>
          <ul className="site-footer__list">
            {SOCIAL_MEDIA_LINKS.map((socialMediaLink) => (
              <li key={socialMediaLink.platformName}>
                <a href={socialMediaLink.profileUrl} target="_blank" rel="noopener noreferrer">
                  {socialMediaLink.platformName}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow-label">Say hello</p>
          <ul className="site-footer__list">
            <li>
              <a href={`mailto:${STUDIO_CONTACT_DETAILS.emailAddress}`}>{STUDIO_CONTACT_DETAILS.emailAddress}</a>
            </li>
            <li>{STUDIO_CONTACT_DETAILS.phoneNumberForDisplay}</li>
            <li>{STUDIO_CONTACT_DETAILS.studioAddress}</li>
          </ul>
        </div>
      </div>

      <p className="site-footer__copyright">
        © {currentYear} {STUDIO_NAME}. All rights reserved.
      </p>
    </footer>
  );
}

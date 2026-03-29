import Link from "next/link";
import { MapPin, Phone, ExternalLink, Heart } from "lucide-react";

function FishIcon() {
  return (
    <svg width="22" height="18" viewBox="0 0 28 22" fill="none" aria-hidden="true">
      <path
        d="M2 11C2 11 8 2 16 4C21 5.5 24 9 25 11C24 13 21 16.5 16 18C8 20 2 11 2 11Z"
        fill="currentColor"
        opacity="0.9"
      />
      <circle cx="20" cy="9.5" r="1.2" fill="#071828" opacity="0.7" />
      <path
        d="M25 11C26.5 9.5 28 7 28 7C28 7 28 15 28 15C28 15 26.5 12.5 25 11Z"
        fill="currentColor"
        opacity="0.7"
      />
    </svg>
  );
}

export default function FTFooter() {
  return (
    <footer className="ft-footer" role="contentinfo">
      <div className="container">
        <div className="ft-footer__grid">
          {/* Brand column */}
          <div>
            <div className="ft-footer__brand-name">
              <FishIcon />
              fishtown takeaways
            </div>
            <p className="ft-footer__tagline">
              Fish, chips, noodles, curries and Malaysian specials.
              Made fresh daily at 392 Ferguson Street, Palmerston North.
            </p>
            <div className="ft-footer__hf-badge">
              <Heart size={14} />
              Cooked in 100% rice bran oil. NZ Heart Foundation recommended.
            </div>
          </div>

          {/* Quick links */}
          <div>
            <p className="ft-footer__col-title">Quick Links</p>
            <div className="ft-footer__links">
              <Link href="/menu" className="ft-footer__link">Our Menu</Link>
              <Link href="/contact" className="ft-footer__link">Contact Us</Link>
              <a
                href="https://fishtowntakeaways.booknorder.co.nz"
                target="_blank"
                rel="noopener noreferrer"
                className="ft-footer__link"
              >
                Order Online
              </a>
              <a
                href="https://www.facebook.com/FishtownTakeaways"
                target="_blank"
                rel="noopener noreferrer"
                className="ft-footer__link"
              >
                Facebook
              </a>
            </div>
          </div>

          {/* Contact + Hours */}
          <div>
            <p className="ft-footer__col-title">Find Us</p>
            <div className="ft-footer__address">
              <div className="ft-footer__addr-row">
                <MapPin size={14} className="ft-footer__addr-icon" />
                <span>392 Ferguson Street<br />Palmerston North Central, 4410</span>
              </div>
              <div className="ft-footer__addr-row--center">
                <Phone size={14} className="ft-footer__addr-icon--center" />
                <a href="tel:063563549" className="ft-footer__link">06 356 3549</a>
              </div>
              <p className="ft-footer__hours-label">Hours</p>
              <p className="ft-footer__hours-text">
                Mon-Thu: 11am-2pm, 4-8:30pm<br />
                Fri: 11am-2pm, 4-9pm<br />
                Sat: 11am-8:30pm<br />
                Sun: 12pm-8:30pm
              </p>
            </div>
          </div>
        </div>

        <div className="ft-footer__bottom">
          <p className="ft-footer__copy">
            &copy; {new Date().getFullYear()} Fishtown Takeaways. 392 Ferguson Street, Palmerston North.
          </p>
          <a
            href="https://www.facebook.com/FishtownTakeaways"
            target="_blank"
            rel="noopener noreferrer"
            className="ft-footer__link ft-footer__ext-link"
          >
            <ExternalLink size={13} />
            Facebook
          </a>
        </div>
      </div>
      <style>{`.footer-credit { text-align: center; font-size: 0.68rem; opacity: 0.35; margin-top: 1.5rem; padding-bottom: 0.75rem; letter-spacing: 0.02em; } .footer-credit a { color: inherit; text-decoration: none; } .footer-credit a:hover { opacity: 0.7; }`}</style>
      <p className="footer-credit">Website by <a href="https://insightly.nz" target="_blank" rel="noopener noreferrer">Insightly</a></p>
    </footer>
  );
}

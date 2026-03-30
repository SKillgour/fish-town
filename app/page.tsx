import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, ExternalLink, Heart, Leaf, ShoppingBag } from "lucide-react";
import FTHero from "@/components/FTHero";
import FTScrollAnimations from "@/components/FTScrollAnimations";
import MoodFinder from "@/components/MoodFinder";

const categories = [
  {
    key: "fish-chips",
    name: "Fish & Chips",
    desc: "Fresh snapper, blue cod and lemon sole. Battered golden in pure rice bran oil.",
    tag: "The Classic",
    photoId: "photo-1519984388953-d2406bc725e1",
    cardClass: "ft-category-card--a",
  },
  {
    key: "burgers",
    name: "Burgers",
    desc: "Beef, chicken or fish. Loaded with what a burger should have.",
    tag: "Handheld",
    photoId: "photo-1568901346375-23c9450c58cd",
    cardClass: "ft-category-card--b",
  },
  {
    key: "curry",
    name: "Curry on Rice",
    desc: "Butter chicken, rendang, chicken satay and vegetable curry.",
    tag: "Slow Cooked",
    photoId: "photo-1565557623262-b51c2513a641",
    cardClass: "ft-category-card--c",
  },
  {
    key: "noodles",
    name: "Noodles",
    desc: "Chow mein, hokkien stir-fry, wonton noodle soup. Made in the wok every time.",
    tag: "Bowl",
    photoId: "photo-1569050467447-ce54b3bbc37d",
    cardClass: "ft-category-card--d",
  },
  {
    key: "chinese",
    name: "Chinese Favourites",
    desc: "Sweet and sour, honey soy, black bean beef. The classics NZ knows and loves.",
    tag: "Heritage",
    photoId: "photo-1765461743456-e3e2960e4635",
    cardClass: "ft-category-card--e",
  },
  {
    key: "daily",
    name: "Daily Specials",
    desc: "Something new, something seasonal. Worth asking every time.",
    tag: "Today Only",
    photoId: "photo-1504674900247-0877df9cc836",
    cardClass: "ft-category-card--f",
  },
];

export default function HomePage() {
  return (
    <>
      <FTScrollAnimations />
      <FTHero />

      {/* ==============================
          WHAT WE MAKE
      ============================== */}
      <section className="ft-section" id="menu-preview">
        <div className="container">
          <div className="ft-categories-intro ft-reveal">
            <p className="ft-section__label">What We Make</p>
            <h2 className="ft-section__title">
              Six reasons to come back.
            </h2>
            <p className="ft-section__desc">
              From a classic snapper in golden batter to a plate of honey soy chicken or chow mein.
              Everything made fresh. Nothing pre-made.
            </p>
          </div>

          <div className="ft-masonry ft-stagger-group">
            {categories.map((cat) => (
              <div
                key={cat.key}
                className={`ft-category-card ${cat.cardClass} ft-stagger-item`}
              >
                <Image
                  src={`https://images.unsplash.com/${cat.photoId}?w=900&q=80&fit=crop`}
                  alt={cat.name}
                  fill
                  className="ft-category-card__img"
                  unoptimized
                />
                <div className="ft-category-card__overlay" />
                <div className="ft-category-card__body">
                  <span className="ft-category-card__tag">{cat.tag}</span>
                  <h3 className="ft-category-card__name">{cat.name}</h3>
                  <p className="ft-category-card__desc">{cat.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="ft-category-cta ft-reveal">
            <Link href="/menu" className="ft-btn-primary">
              View Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* ==============================
          MOOD FINDER
      ============================== */}
      <section className="ft-section ft-section--surface" id="mood">
        <div className="container">
          <MoodFinder />
        </div>
      </section>

      {/* ==============================
          WHY FISHTOWN
      ============================== */}
      <section className="ft-section" id="why">
        <div className="container">
          <div className="ft-why">
            <div className="ft-why__image-wrap ft-reveal">
              <div className="ft-why__image-main">
                <Image
                  src="https://images.unsplash.com/photo-1519984388953-d2406bc725e1?w=800&q=85&fit=crop"
                  alt="Fresh fish being prepared"
                  width={600}
                  height={750}
                  unoptimized
                />
              </div>
              <div className="ft-why__badge">
                <p className="ft-why__badge-label">Heart Foundation</p>
                <p className="ft-why__badge-text">Recommended Oil</p>
              </div>
            </div>

            <div className="ft-why__content">
              <p className="ft-section__label ft-reveal">Why Fishtown</p>
              <h2 className="ft-section__title ft-reveal">
                Not your average takeaway.
              </h2>
              <p className="ft-section__desc ft-reveal">
                Most places use cheap oil. We use 100% pure rice bran oil. It has no cholesterol,
                zero trans fats, and a high smoke point that keeps the flavour clean.
                The NZ Heart Foundation recommends it. Your tastebuds will agree.
              </p>

              <div className="ft-why__features">
                <div className="ft-why__feature">
                  <div className="ft-why__feature-icon ft-why__feature-icon--amber">
                    <Heart size={22} />
                  </div>
                  <div>
                    <h3 className="ft-why__feature-title">100% Rice Bran Oil</h3>
                    <p className="ft-why__feature-desc">
                      No cholesterol, zero trans fats. Recommended by the NZ Heart Foundation.
                      Cleaner frying, better flavour, better for you.
                    </p>
                  </div>
                </div>

                <div className="ft-why__feature">
                  <div className="ft-why__feature-icon ft-why__feature-icon--teal">
                    <Leaf size={22} />
                  </div>
                  <div>
                    <h3 className="ft-why__feature-title">Made Fresh Daily</h3>
                    <p className="ft-why__feature-desc">
                      Nothing sits in a bain-marie all day. Chow mein, honey soy, sweet and sour,
                      each batch made from scratch. You can tell the difference.
                    </p>
                  </div>
                </div>

                <div className="ft-why__feature">
                  <div className="ft-why__feature-icon ft-why__feature-icon--navy">
                    <ShoppingBag size={22} />
                  </div>
                  <div>
                    <h3 className="ft-why__feature-title">Pick Up or Order Online</h3>
                    <p className="ft-why__feature-desc">
                      Walk in or get ahead of the queue. Order through our online system and
                      your food will be ready when you arrive.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==============================
          FIND US
      ============================== */}
      <section className="ft-section ft-section--dark" id="find-us">
        <div className="container">
          <div className="ft-find">
            <div>
              <p className="ft-section__label ft-reveal">Come Find Us</p>
              <h2 className="ft-section__title ft-section__title--light ft-reveal">
                Right in the heart of Palmy.
              </h2>
              <p className="ft-section__desc ft-section__desc--light ft-reveal">
                392 Ferguson Street, Palmerston North Central. Easy to find, worth the trip.
                Call ahead or order online and skip the wait.
              </p>

              <div className="ft-find__info ft-find__info-wrap">
                <div className="ft-find__detail ft-reveal">
                  <div className="ft-find__detail-icon">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="ft-find__detail-label">Address</p>
                    <p className="ft-find__detail-value">
                      392 Ferguson Street<br />
                      Palmerston North Central, 4410
                    </p>
                  </div>
                </div>

                <div className="ft-find__detail ft-reveal">
                  <div className="ft-find__detail-icon">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="ft-find__detail-label">Phone</p>
                    <a href="tel:063563549" className="ft-find__detail-value ft-find__detail-link">
                      06 356 3549
                    </a>
                  </div>
                </div>

                <div className="ft-find__detail ft-reveal">
                  <div className="ft-find__detail-icon">
                    <ShoppingBag size={20} />
                  </div>
                  <div>
                    <p className="ft-find__detail-label">Order Online</p>
                    <a
                      href="https://fishtowntakeaways.booknorder.co.nz"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ft-find__detail-value ft-find__detail-link"
                    >
                      fishtowntakeaways.booknorder.co.nz
                    </a>
                  </div>
                </div>

                <div className="ft-find__detail ft-reveal">
                  <div className="ft-find__detail-icon">
                    <ExternalLink size={20} />
                  </div>
                  <div>
                    <p className="ft-find__detail-label">Facebook</p>
                    <a
                      href="https://www.facebook.com/FishtownTakeaways"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ft-find__detail-value ft-find__detail-link"
                    >
                      /FishtownTakeaways
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="ft-reveal">
              <p className="ft-hours-heading">Opening Hours</p>
              <table className="ft-hours-table">
                <thead>
                  <tr>
                    <th>Day</th>
                    <th>Hours</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Monday</td>
                    <td>11:00am - 2:00pm, 4:00pm - 8:30pm</td>
                  </tr>
                  <tr>
                    <td>Tuesday</td>
                    <td>11:00am - 2:00pm, 4:00pm - 8:30pm</td>
                  </tr>
                  <tr>
                    <td>Wednesday</td>
                    <td>11:00am - 2:00pm, 4:00pm - 8:30pm</td>
                  </tr>
                  <tr>
                    <td>Thursday</td>
                    <td>11:00am - 2:00pm, 4:00pm - 8:30pm</td>
                  </tr>
                  <tr>
                    <td>Friday</td>
                    <td>11:00am - 2:00pm, 4:00pm - 9:00pm</td>
                  </tr>
                  <tr>
                    <td>Saturday</td>
                    <td>11:00am - 8:30pm</td>
                  </tr>
                  <tr>
                    <td>Sunday</td>
                    <td>12:00pm - 8:30pm</td>
                  </tr>
                </tbody>
              </table>

              <div className="ft-find__hours-wrap">
                <a
                  href="https://fishtowntakeaways.booknorder.co.nz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ft-btn-accent"
                >
                  <ShoppingBag size={16} />
                  Order Online Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

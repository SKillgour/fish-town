import type { Metadata } from "next";
import { ShoppingBag } from "lucide-react";
import FTScrollAnimations from "@/components/FTScrollAnimations";

export const metadata: Metadata = {
  title: "Menu | Fishtown Takeaways | Palmerston North",
  description:
    "Fish & chips, burgers, noodles, curries and Chinese favourites. Full menu for Fishtown Takeaways, 392 Ferguson Street, Palmerston North.",
};

const menuData = [
  {
    id: "fish-chips",
    title: "Fish & Chips",
    borderColor: "amber",
    items: [
      { name: "Battered Snapper", price: "$9" },
      { name: "Battered Blue Cod", price: "$13" },
      { name: "Battered Lemon Sole", price: "$11" },
      { name: "Scallops", price: "$2 each" },
      { name: "Chips Small", price: "$3.50" },
      { name: "Chips Large", price: "$5.50" },
      { name: "Fish Cake", price: "$3" },
    ],
  },
  {
    id: "burgers",
    title: "Burgers",
    borderColor: "amber",
    items: [
      { name: "Classic Beef Burger", price: "$11" },
      { name: "Chicken Burger", price: "$11" },
      { name: "Fish Burger", price: "$11" },
      { name: "Double Beef Burger", price: "$14" },
      { name: "Loaded Cheese Burger", note: "with bacon and BBQ sauce", price: "$13" },
    ],
  },
  {
    id: "noodles",
    title: "Noodles",
    borderColor: "teal",
    items: [
      { name: "Chow Mein", price: "$13" },
      { name: "Stir-Fried Hokkien Noodles", price: "$14" },
      { name: "Wonton Noodle Soup", price: "$14" },
      { name: "Fried Rice", price: "$12" },
    ],
  },
  {
    id: "curry",
    title: "Curry on Rice",
    borderColor: "teal",
    items: [
      { name: "Butter Chicken Curry", price: "$14" },
      { name: "Black Bean Beef", price: "$15" },
      { name: "Vegetable Curry", price: "$12" },
      { name: "Chicken Satay on Rice", price: "$14" },
    ],
  },
  {
    id: "drinks",
    title: "Drinks",
    borderColor: "amber",
    items: [
      { name: "Soft Drinks", price: "$3" },
      { name: "Water", price: "$2" },
      { name: "Juice", price: "$3.50" },
    ],
  },
];

const chineseFavourites = [
  {
    name: "Spring Rolls",
    desc: "Crispy golden rolls filled with pork and vegetables. A classic starter or side with any meal.",
  },
  {
    name: "Honey Soy Chicken",
    desc: "Tender chicken pieces glazed in a rich honey soy sauce. Sweet, sticky and impossible to resist.",
  },
  {
    name: "Sweet and Sour Pork",
    desc: "Crispy pork in a tangy, glossy sauce with pineapple and capsicum. The NZ Chinese takeaway staple.",
  },
  {
    name: "Lemon Chicken",
    desc: "Lightly battered chicken breast in a bright lemon sauce. Clean flavour, generous serve.",
  },
];

export default function MenuPage() {
  return (
    <>
      <FTScrollAnimations />

      {/* Hero */}
      <div className="ft-menu-hero">
        <div className="ft-menu-hero__bg-text" aria-hidden="true">MENU</div>
        <div className="container ft-menu-hero-content">
          <p className="ft-section__label">Fishtown Takeaways</p>
          <h1 className="ft-menu-h1">The Full Menu.</h1>
          <p className="ft-menu-hero-sub">
            Everything cooked fresh. Prices shown are current. Dine in or order online.
          </p>
          <a
            href="https://fishtowntakeaways.booknorder.co.nz"
            target="_blank"
            rel="noopener noreferrer"
            className="ft-btn-accent"
          >
            <ShoppingBag size={16} />
            Order Online
          </a>
        </div>
      </div>

      {/* Oil banner */}
      <div className="ft-menu-banner">
        <div className="container">
          <p className="ft-menu-banner__text">
            Cooked in 100% pure rice bran oil. No cholesterol, zero trans fats. Recommended by the NZ Heart Foundation.
          </p>
        </div>
      </div>

      {/* Menu content */}
      <div className="ft-section">
        <div className="container">

          {/* Standard menu sections */}
          {menuData.map((section) => (
            <div key={section.id} className="ft-menu-section ft-reveal">
              <div className="ft-menu-section__header">
                <div
                  className={`ft-menu-section__border ft-menu-section__border--${section.borderColor}`}
                />
                <h2 className="ft-menu-section__title">{section.title}</h2>
              </div>
              <div className="ft-menu-items">
                {section.items.map((item, i) => (
                  <div key={i} className="ft-menu-item">
                    <div>
                      <p className="ft-menu-item__name">{item.name}</p>
                      {"note" in item && item.note && (
                        <p className="ft-menu-item__note">{item.note}</p>
                      )}
                    </div>
                    <span className="ft-menu-item__price">{item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Chinese Favourites */}
          <div className="ft-menu-section ft-reveal">
            <div className="ft-menu-section__header">
              <div className="ft-menu-section__border ft-menu-section__border--teal" />
              <div>
                <h2 className="ft-menu-section__title">Chinese Favourites</h2>
                <p className="ft-menu-section__note">
                  The classics NZ knows and loves. Ask us what is available today.
                </p>
              </div>
            </div>
            <div className="ft-menu-specials">
              {chineseFavourites.map((item) => (
                <div key={item.name} className="ft-menu-special-card">
                  <p className="ft-menu-special-card__name">{item.name}</p>
                  <p className="ft-menu-special-card__desc">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="ft-menu-cta-box ft-reveal">
            <p className="ft-menu-cta-title">Ready to order?</p>
            <p className="ft-menu-cta-sub">
              Order online and skip the queue. Pick up from 392 Ferguson Street.
            </p>
            <a
              href="https://fishtowntakeaways.booknorder.co.nz"
              target="_blank"
              rel="noopener noreferrer"
              className="ft-btn-primary"
            >
              <ShoppingBag size={16} />
              Order Online
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

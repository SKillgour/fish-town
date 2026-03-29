"use client";

import { useState } from "react";
import { MapPin, Phone, ExternalLink, Clock, ShoppingBag, Send } from "lucide-react";
import FTScrollAnimations from "@/components/FTScrollAnimations";

const hours = [
  { day: "Monday", times: "11:00am - 2:00pm, 4:00pm - 8:30pm" },
  { day: "Tuesday", times: "11:00am - 2:00pm, 4:00pm - 8:30pm" },
  { day: "Wednesday", times: "11:00am - 2:00pm, 4:00pm - 8:30pm" },
  { day: "Thursday", times: "11:00am - 2:00pm, 4:00pm - 8:30pm" },
  { day: "Friday", times: "11:00am - 2:00pm, 4:00pm - 9:00pm" },
  { day: "Saturday", times: "11:00am - 8:30pm" },
  { day: "Sunday", times: "12:00pm - 8:30pm" },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <FTScrollAnimations />

      {/* Page hero */}
      <div className="ft-page-hero">
        <div className="ft-page-hero__bg-circle" aria-hidden="true" />
        <div className="container">
          <p className="ft-section__label">Fishtown Takeaways</p>
          <h1 className="ft-page-h1">Get in Touch.</h1>
          <p className="ft-page-sub">
            Call us, find us on Facebook, or send a message below.
            For the fastest response, give us a ring.
          </p>
        </div>
      </div>

      {/* Main content */}
      <section className="ft-section">
        <div className="container">
          <div className="ft-contact-grid">

            {/* LEFT: Contact details + hours */}
            <div className="ft-reveal">
              <p className="ft-contact-section-title">Contact Details</p>

              <div className="ft-contact-detail-block">
                <div className="ft-contact-icon">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="ft-contact-label">Address</p>
                  <p className="ft-contact-value">
                    392 Ferguson Street<br />
                    Palmerston North Central, 4410<br />
                    New Zealand
                  </p>
                </div>
              </div>

              <div className="ft-contact-detail-block">
                <div className="ft-contact-icon">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="ft-contact-label">Phone</p>
                  <p className="ft-contact-value">
                    <a href="tel:063563549">06 356 3549</a>
                  </p>
                </div>
              </div>

              <div className="ft-contact-detail-block">
                <div className="ft-contact-icon">
                  <ExternalLink size={20} />
                </div>
                <div>
                  <p className="ft-contact-label">Facebook</p>
                  <p className="ft-contact-value">
                    <a
                      href="https://www.facebook.com/FishtownTakeaways"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      facebook.com/FishtownTakeaways
                    </a>
                  </p>
                </div>
              </div>

              <div className="ft-contact-detail-block">
                <div className="ft-contact-icon">
                  <ShoppingBag size={20} />
                </div>
                <div>
                  <p className="ft-contact-label">Order Online</p>
                  <p className="ft-contact-value">
                    <a
                      href="https://fishtowntakeaways.booknorder.co.nz"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      fishtowntakeaways.booknorder.co.nz
                    </a>
                  </p>
                </div>
              </div>

              <div className="ft-contact-detail-block">
                <div className="ft-contact-icon">
                  <Clock size={20} />
                </div>
                <div className="ft-contact-hours-wrap">
                  <p className="ft-contact-label--spaced">Opening Hours</p>
                  <table className="ft-contact-hours-table">
                    <tbody>
                      {hours.map((row) => (
                        <tr key={row.day}>
                          <td>{row.day}</td>
                          <td>{row.times}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* RIGHT: Contact form */}
            <div className="ft-reveal">
              <p className="ft-contact-section-title">Send a Message</p>
              <p className="ft-subsection-body">
                For orders and quick questions, please call us. For everything else, use the form below.
              </p>

              {submitted ? (
                <div className="ft-form-success">
                  <p className="ft-form-success__title">Message received.</p>
                  <p className="ft-form-success__body">
                    Thanks for getting in touch. We will get back to you as soon as we can.
                    For urgent questions, give us a call on{" "}
                    <a href="tel:063563549" className="ft-form-success__link">
                      06 356 3549
                    </a>
                    .
                  </p>
                </div>
              ) : (
                <form className="ft-contact-form" onSubmit={handleSubmit} noValidate>
                  <div className="ft-form-group">
                    <label htmlFor="contact-name" className="ft-form-label">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      className="ft-form-input"
                      placeholder="Jane Smith"
                      value={form.name}
                      onChange={handleChange}
                      required
                      autoComplete="name"
                    />
                  </div>

                  <div className="ft-form-group">
                    <label htmlFor="contact-phone" className="ft-form-label">
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      className="ft-form-input"
                      placeholder="021 000 0000"
                      value={form.phone}
                      onChange={handleChange}
                      autoComplete="tel"
                    />
                  </div>

                  <div className="ft-form-group">
                    <label htmlFor="contact-message" className="ft-form-label">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      className="ft-form-textarea"
                      placeholder="Hi, I have a question about..."
                      value={form.message}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <button type="submit" className="ft-btn-primary">
                    <Send size={15} />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

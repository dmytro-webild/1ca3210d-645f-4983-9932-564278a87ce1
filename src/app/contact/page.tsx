"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import ContactText from "@/components/sections/contact/ContactText";
import FooterBaseCard from "@/components/sections/footer/FooterBaseCard";
import Link from "next/link";

export default function ContactPage() {
  const navItems = [
    { name: "Home", id: "home" },
    { name: "Menu", id: "menu" },
    { name: "About", id: "about" },
    { name: "Gallery", id: "gallery" },
    { name: "Contact", id: "contact" },
  ];

  const footerColumns = [
    {
      title: "Restaurant",
      items: [
        { label: "Menu", href: "/menu" },
        { label: "Gallery", href: "/gallery" },
        { label: "Reservations", href: "#reservation" },
        { label: "Special Events", href: "/contact" },
      ],
    },
    {
      title: "Company",
      items: [
        { label: "About Us", href: "/about" },
        { label: "Our Story", href: "/about" },
        { label: "Careers", href: "#" },
        { label: "Blog", href: "#" },
      ],
    },
    {
      title: "Contact",
      items: [
        { label: "Phone: +971 4 123 4567", href: "tel:+97141234567" },
        { label: "Email: info@oldhouserestaurant.ae", href: "mailto:info@oldhouserestaurant.ae" },
        { label: "Al Fahidi, Old Dubai", href: "#" },
        { label: "Open Daily: 11:00 - 23:00", href: "#" },
      ],
    },
    {
      title: "Follow Us",
      items: [
        { label: "Instagram", href: "#" },
        { label: "Facebook", href: "#" },
        { label: "TripAdvisor", href: "#" },
        { label: "Google Maps", href: "#" },
      ],
    },
  ];

  return (
    <ThemeProvider
      defaultButtonVariant="shift-hover"
      defaultTextAnimation="background-highlight"
      borderRadius="soft"
      contentWidth="medium"
      sizing="medium"
      background="grid"
      cardStyle="subtle-shadow"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="normal"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="Old House Restaurant"
          navItems={navItems}
          button={{
            text: "Book a Table",
            href: "#reservation",
          }}
          className="floating-navbar-luxury"
          navItemClassName="nav-item-elegant"
          buttonClassName="btn-gold-primary"
          buttonTextClassName="text-dark-green"
        />
      </div>

      <div id="contact-main" data-section="contact-main">
        <ContactText
          text="Ready to join us for an unforgettable dining experience? Get in touch with Old House Restaurant today. Whether you're planning a special celebration, a family gathering, or simply want to enjoy authentic Emirati cuisine, our team is here to welcome you. Contact us via phone, email, or visit us in person at our historic location in Old Dubai."
          background={{
            variant: "radial-gradient",
          }}
          useInvertedBackground={false}
          animationType="background-highlight"
          buttons={[
            {
              text: "Call Now",
              href: "tel:+97141234567",
            },
            {
              text: "Send Email",
              href: "mailto:info@oldhouserestaurant.ae",
            },
          ]}
          ariaLabel="Contact section for Old House Restaurant"
          containerClassName="contact-main-section"
          textClassName="text-3xl font-playfair font-bold text-dark-green"
        />
      </div>

      <div id="contact-details" data-section="contact-details">
        <div className="mx-auto px-4 md:px-6 py-16 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-card rounded-lg p-8 shadow-subtle">
              <h3 className="text-2xl font-playfair font-bold text-dark-green mb-6">Visit Us</h3>
              <div className="space-y-4 text-dark-green">
                <div>
                  <p className="font-semibold mb-1">Address</p>
                  <p className="opacity-90">Al Fahidi, Old Dubai, Dubai, UAE</p>
                </div>
                <div>
                  <p className="font-semibold mb-1">Hours</p>
                  <p className="opacity-90">Monday - Sunday: 11:00 AM - 11:00 PM</p>
                </div>
                <div>
                  <p className="font-semibold mb-1">Closed</p>
                  <p className="opacity-90">Private events available upon request</p>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-lg p-8 shadow-subtle">
              <h3 className="text-2xl font-playfair font-bold text-dark-green mb-6">Get in Touch</h3>
              <div className="space-y-4 text-dark-green">
                <div>
                  <p className="font-semibold mb-1">Phone</p>
                  <Link href="tel:+97141234567" className="text-primary-cta hover:text-accent transition-colors">
                    +971 4 123 4567
                  </Link>
                </div>
                <div>
                  <p className="font-semibold mb-1">Email</p>
                  <Link href="mailto:info@oldhouserestaurant.ae" className="text-primary-cta hover:text-accent transition-colors">
                    info@oldhouserestaurant.ae
                  </Link>
                </div>
                <div>
                  <p className="font-semibold mb-1">Reservations</p>
                  <p className="opacity-90">Call us to book your table or inquire about private events</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="contact-cta" data-section="contact-cta">
        <div className="mx-auto px-4 md:px-6 py-12 md:py-16">
          <div className="bg-gradient-to-r from-dark-green/5 to-primary-cta/5 rounded-lg p-8 md:p-12 text-center max-w-2xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-playfair font-bold text-dark-green mb-4">
              Have Questions?
            </h3>
            <p className="text-dark-green opacity-90 mb-6">
              Our dedicated team is ready to assist you with reservations, special requests, or any inquiries about Old House Restaurant.
            </p>
            <Link
              href="tel:+97141234567"
              className="inline-block bg-primary-cta text-primary-cta-text px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-shadow"
            >
              Contact Us Today
            </Link>
          </div>
        </div>
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseCard
          logoText="Old House Restaurant"
          columns={footerColumns}
          copyrightText="© 2025 Old House Restaurant. All rights reserved. | Heritage & Culinary Excellence"
          ariaLabel="Site footer"
          containerClassName="footer-luxury"
          logoTextClassName="text-2xl font-playfair font-bold text-primary-cta"
          columnTitleClassName="text-lg font-playfair font-semibold text-dark-green"
          columnItemClassName="text-sm text-dark-green hover:text-primary-cta"
        />
      </div>
    </ThemeProvider>
  );
}
"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import TextAbout from "@/components/sections/about/TextAbout";
import FeatureCardMedia from "@/components/sections/feature/FeatureCardMedia";
import ContactText from "@/components/sections/contact/ContactText";
import FooterBaseCard from "@/components/sections/footer/FooterBaseCard";
import Link from "next/link";
import { Award, Sparkles } from "lucide-react";

export default function AboutPage() {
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
          button={{ text: "Book a Table", href: "#reservation" }}
          className="floating-navbar-luxury"
          navItemClassName="nav-item-elegant"
          buttonClassName="btn-gold-primary"
          buttonTextClassName="text-dark-green"
        />
      </div>

      <div id="about-heritage" data-section="about-heritage" className="mx-auto px-4 md:px-6">
        <TextAbout
          tag="Our Heritage"
          tagIcon={Award}
          tagAnimation="slide-up"
          title="A Hidden Gem in Historic Old Dubai"
          buttons={[
            { text: "Explore Our Story", href: "/about" },
            { text: "View Gallery", href: "/gallery" },
          ]}
          buttonAnimation="slide-up"
          useInvertedBackground={false}
          ariaLabel="About section detailing Old House Restaurant heritage"
          containerClassName="about-heritage-section py-20"
          titleClassName="text-5xl font-playfair font-bold text-dark-green"
        />
      </div>

      <div id="about-ambiance" data-section="about-ambiance" className="mx-auto px-4 md:px-6">
        <FeatureCardMedia
          title="The Ambiance Experience"
          description="Discover what makes our restaurant a beloved heritage destination. Every corner tells a story of Emirati tradition and cultural pride."
          features={[
            {
              id: "architecture",
              title: "Historic Architecture",
              description: "Our beautifully restored traditional Emirati house showcases intricate mashrabiya windows, ornate wooden doors, and authentic heritage design elements.",
              tag: "Heritage Building",
              imageSrc: "http://img.b2bpic.net/free-vector/elegant-arabic-pattern_1111-218.jpg?_wi=2",
              imageAlt: "Traditional mashrabiya lattice window pattern",
            },
            {
              id: "atmosphere",
              title: "Welcoming Atmosphere",
              description: "Step into a warm, intimate setting where every detail celebrates Emirati hospitality. Our thoughtfully designed spaces create the perfect backdrop for memorable dining.",
              tag: "Cultural Space",
              imageSrc: "http://img.b2bpic.net/free-photo/side-view-wild-berries-clay-pot-table_141793-3800.jpg?_wi=1",
              imageAlt: "Luxury Arabic restaurant seating area",
            },
            {
              id: "heritage-journey",
              title: "Journey Through Time",
              description: "Dine surrounded by authentic artifacts and carefully curated décor that transport you through the rich history of Dubai and the Arabian Gulf.",
              tag: "Cultural Journey",
              imageSrc: "http://img.b2bpic.net/free-photo/closeup-shot-male-walking-deserted-lands-blue-sky_181624-55506.jpg",
              imageAlt: "Old Dubai historic district landscape",
            },
            {
              id: "connection",
              title: "Community Connection",
              description: "More than a restaurant, we're a gathering place where families, friends, and travelers connect over authentic cuisine and shared appreciation for heritage.",
              tag: "Social Hub",
              imageSrc: "http://img.b2bpic.net/free-photo/two-barkeepers-with-cake_23-2147821205.jpg?_wi=7",
              imageAlt: "Professional restaurant staff providing hospitality",
            },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          tag="What We Offer"
          tagAnimation="slide-up"
          carouselMode="buttons"
          ariaLabel="About page - ambiance and experience features"
          containerClassName="about-ambiance-section py-20"
          cardTitleClassName="text-2xl font-playfair font-bold text-dark-green"
          cardDescriptionClassName="text-base text-dark-green"
        />
      </div>

      <div id="about-mission-cta" data-section="about-mission-cta" className="mx-auto px-4 md:px-6">
        <ContactText
          text="Committed to preserving tradition while delivering exceptional culinary experiences. Join us in celebrating the richness of Emirati heritage and international flavors in a setting that honors both past and present."
          background={{ variant: "radial-gradient" }}
          useInvertedBackground={false}
          animationType="background-highlight"
          buttons={[
            { text: "Reserve Your Table", href: "#reservation" },
            { text: "Call +971 4 123 4567", href: "tel:+97141234567" },
          ]}
          ariaLabel="About page mission call to action"
          containerClassName="about-mission-cta-section py-20"
          textClassName="text-3xl font-playfair font-bold text-dark-green"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseCard
          logoText="Old House Restaurant"
          columns={footerColumns}
          copyrightText="© 2025 Old House Restaurant. All rights reserved. | Heritage & Culinary Excellence"
          ariaLabel="Site footer"
          containerClassName="footer-luxury"
          logoTextClassName="text-2xl font-playfair font-bold text-gold"
          columnTitleClassName="text-lg font-playfair font-semibold text-dark-green"
          columnItemClassName="text-sm text-dark-green hover:text-gold"
        />
      </div>
    </ThemeProvider>
  );
}
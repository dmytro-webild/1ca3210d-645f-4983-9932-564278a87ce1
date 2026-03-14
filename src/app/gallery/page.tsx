"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import FeatureCardMedia from "@/components/sections/feature/FeatureCardMedia";
import ProductCardFour from "@/components/sections/product/ProductCardFour";
import ContactText from "@/components/sections/contact/ContactText";
import FooterBaseCard from "@/components/sections/footer/FooterBaseCard";
import Link from "next/link";
import { Sparkles } from "lucide-react";

export default function GalleryPage() {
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

      <div id="gallery-highlights" data-section="gallery-highlights" className="mx-auto px-4 md:px-6">
        <FeatureCardMedia
          title="Gallery Highlights"
          description="Step into the world of Old House Restaurant through our visual collection. Each image captures the essence of heritage, cuisine, and unforgettable moments shared within our walls."
          features={[
            {
              id: "interior-1",
              title: "Heritage Interiors",
              description: "Explore the beautifully restored traditional Emirati architecture that defines our dining spaces, featuring intricate details and warm ambiance.",
              tag: "Architecture",
              imageSrc: "http://img.b2bpic.net/free-photo/beautiful-castle-architecture_23-2150754845.jpg?_wi=4",
              imageAlt: "Old House Restaurant interior with traditional Emirati décor",
            },
            {
              id: "seating",
              title: "Comfortable Seating",
              description: "Our thoughtfully designed dining areas provide comfort and intimacy, creating the perfect setting for romantic dinners, family gatherings, or business meetings.",
              tag: "Ambiance",
              imageSrc: "http://img.b2bpic.net/free-photo/side-view-wild-berries-clay-pot-table_141793-3800.jpg?_wi=2",
              imageAlt: "Luxury Arabic restaurant seating area",
            },
            {
              id: "window-details",
              title: "Architectural Details",
              description: "Admire the intricate mashrabiya windows and ornate wooden elements that showcase traditional Islamic geometric patterns and Emirati craftsmanship.",
              tag: "Design",
              imageSrc: "http://img.b2bpic.net/free-vector/elegant-arabic-pattern_1111-218.jpg?_wi=3",
              imageAlt: "Traditional mashrabiya lattice window pattern",
            },
            {
              id: "team",
              title: "Our Team",
              description: "Meet the dedicated professionals who bring warmth, expertise, and genuine hospitality to every dining experience at Old House Restaurant.",
              tag: "Hospitality",
              imageSrc: "http://img.b2bpic.net/free-photo/two-barkeepers-with-cake_23-2147821205.jpg?_wi=8",
              imageAlt: "Professional restaurant staff portrait",
            },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          tag="Visual Tour"
          tagAnimation="slide-up"
          carouselMode="buttons"
          ariaLabel="Gallery highlights showcasing restaurant interiors and team"
          containerClassName="gallery-highlights-section py-20"
          cardTitleClassName="text-2xl font-playfair font-bold text-dark-green"
          cardDescriptionClassName="text-base text-dark-green"
        />
      </div>

      <div id="gallery-dishes" data-section="gallery-dishes" className="mx-auto px-4 md:px-6">
        <ProductCardFour
          title="Culinary Showcase"
          description="Discover our most visually stunning dishes that blend tradition, flavor, and artistic presentation. Each plate tells a story of our commitment to culinary excellence."
          tag="Featured Dishes"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          products={[
            {
              id: "fresh-fish-gallery",
              name: "Grilled Fresh Fish",
              price: "AED 85",
              variant: "Seafood Specialty",
              imageSrc: "http://img.b2bpic.net/free-photo/top-view-delicious-dish-assortment_23-2148494029.jpg?_wi=5",
              imageAlt: "Fresh grilled fish with traditional spices",
            },
            {
              id: "emirati-plate-gallery",
              name: "Traditional Emirati Feast",
              price: "AED 95",
              variant: "Heritage Cuisine",
              imageSrc: "http://img.b2bpic.net/free-photo/mushrooms-sauce-with-fried-fries_140725-2814.jpg?_wi=4",
              imageAlt: "Authentic Emirati meal platter",
            },
            {
              id: "meats-gallery",
              name: "Premium Grilled Meats",
              price: "AED 110",
              variant: "BBQ Selection",
              imageSrc: "http://img.b2bpic.net/free-photo/lamb-kebab-rice-pepper-onion-tomato-side-view_140725-11282.jpg?_wi=4",
              imageAlt: "Assorted grilled meat kebabs",
            },
            {
              id: "persian-rice-gallery",
              name: "Persian Saffron Rice",
              price: "AED 75",
              variant: "Persian Special",
              imageSrc: "http://img.b2bpic.net/free-photo/top-view-dushpara-with-pomegranate-seeds-vinegar-dough-board-table_176474-3346.jpg?_wi=3",
              imageAlt: "Aromatic Persian saffron rice",
            },
            {
              id: "indian-curry-gallery",
              name: "Spiced Indian Curry",
              price: "AED 80",
              variant: "Indian Specialty",
              imageSrc: "http://img.b2bpic.net/free-vector/gradient-indian-food-restaurant-landing-page_23-2149427391.jpg?_wi=3",
              imageAlt: "Aromatic Indian curry with rice",
            },
          ]}
          gridVariant="asymmetric-60-wide-40-narrow"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          carouselMode="buttons"
          ariaLabel="Gallery culinary showcase with featured dishes"
          containerClassName="gallery-dishes-section py-20"
          cardNameClassName="text-lg font-playfair font-bold text-dark-green"
          cardPriceClassName="text-xl font-bold text-gold"
        />
      </div>

      <div id="gallery-cta" data-section="gallery-cta" className="mx-auto px-4 md:px-6">
        <ContactText
          text="Captivated by what you see? Come experience the magic of Old House Restaurant in person. Our gallery only captures moments—the true experience awaits you in our heritage dining rooms."
          background={{ variant: "radial-gradient" }}
          useInvertedBackground={false}
          animationType="background-highlight"
          buttons={[
            { text: "Book Your Visit", href: "#reservation" },
            { text: "Explore Our Menu", href: "/menu" },
          ]}
          ariaLabel="Gallery page call to action"
          containerClassName="gallery-cta-section py-20"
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
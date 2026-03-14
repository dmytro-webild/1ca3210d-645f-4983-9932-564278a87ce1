"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import ProductCardFour from "@/components/sections/product/ProductCardFour";
import TextAbout from "@/components/sections/about/TextAbout";
import FooterBaseCard from "@/components/sections/footer/FooterBaseCard";
import { Sparkles, Award } from "lucide-react";

export default function MenuPage() {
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
      {/* Navbar */}
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          navItems={navItems}
          brandName="Old House Restaurant"
          button={{
            text: "Book a Table",
            href: "/menu",
          }}
          className="floating-navbar-luxury"
          navItemClassName="nav-item-elegant"
          buttonClassName="btn-gold-primary"
          buttonTextClassName="text-dark-green"
        />
      </div>

      {/* Menu Introduction Section */}
      <div id="menu-intro" data-section="menu-intro" className="mx-auto px-4 md:px-6">
        <TextAbout
          tag="Our Signature Menu"
          tagIcon={Award}
          tagAnimation="slide-up"
          title="Explore Our Culinary Journey"
          buttons={[
            { text: "Reserve Your Table", href: "#reservation" },
            { text: "Back to Home", href: "/" },
          ]}
          buttonAnimation="slide-up"
          useInvertedBackground={false}
          ariaLabel="Menu introduction section"
          containerClassName="menu-intro-section"
          titleClassName="text-4xl font-playfair font-bold text-dark-green"
        />
      </div>

      {/* Appetizers & Starters */}
      <div id="appetizers" data-section="appetizers" className="mx-auto px-4 md:px-6">
        <ProductCardFour
          title="Appetizers & Starters"
          description="Begin your culinary journey with our carefully selected appetizers, featuring fresh ingredients and traditional recipes."
          tag="First Course"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          products={[
            {
              id: "hummus",
              name: "Hummus Trio",
              price: "AED 28",
              variant: "Classic Lebanese",
              imageSrc: "http://img.b2bpic.net/free-photo/mushrooms-sauce-with-fried-fries_140725-2814.jpg?_wi=2",
              imageAlt: "Creamy hummus selection",
            },
            {
              id: "mezze",
              name: "Traditional Mezze Platter",
              price: "AED 45",
              variant: "Shared Appetizer",
              imageSrc: "http://img.b2bpic.net/free-photo/top-view-delicious-dish-assortment_23-2148494029.jpg?_wi=3",
              imageAlt: "Selection of mezze dishes",
            },
            {
              id: "kebab-meat",
              name: "Lamb Kibbeh",
              price: "AED 32",
              variant: "Authentic Levantine",
              imageSrc: "http://img.b2bpic.net/free-photo/lamb-kebab-rice-pepper-onion-tomato-side-view_140725-11282.jpg?_wi=2",
              imageAlt: "Golden lamb kibbeh",
            },
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          carouselMode="buttons"
          ariaLabel="Appetizers and starters section"
          containerClassName="appetizers-section"
          cardNameClassName="text-lg font-playfair font-bold text-dark-green"
          cardPriceClassName="text-xl font-bold text-gold"
        />
      </div>

      {/* Main Courses */}
      <div id="main-courses" data-section="main-courses" className="mx-auto px-4 md:px-6">
        <ProductCardFour
          title="Main Courses"
          description="Indulge in our signature main dishes, prepared with the finest ingredients and time-honored cooking techniques."
          tag="Entrée Selection"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          products={[
            {
              id: "grilled-fish-main",
              name: "Hammour - Grilled Local Fish",
              price: "AED 95",
              variant: "House Specialty",
              imageSrc: "http://img.b2bpic.net/free-photo/top-view-delicious-dish-assortment_23-2148494029.jpg?_wi=4",
              imageAlt: "Perfectly grilled hammour fish",
            },
            {
              id: "lamb-meat",
              name: "Lamb Charcoal Grilled",
              price: "AED 110",
              variant: "Premium Selection",
              imageSrc: "http://img.b2bpic.net/free-photo/lamb-kebab-rice-pepper-onion-tomato-side-view_140725-11282.jpg?_wi=3",
              imageAlt: "Tender grilled lamb chops",
            },
            {
              id: "emirati-main",
              name: "Tharid - Emirati Bread Stew",
              price: "AED 75",
              variant: "Heritage Classic",
              imageSrc: "http://img.b2bpic.net/free-photo/mushrooms-sauce-with-fried-fries_140725-2814.jpg?_wi=3",
              imageAlt: "Traditional Emirati tharid",
            },
            {
              id: "persian-main",
              name: "Tahdig with Saffron Rice",
              price: "AED 85",
              variant: "Persian Treasures",
              imageSrc: "http://img.b2bpic.net/free-photo/top-view-dushpara-with-pomegranate-seeds-vinegar-dough-board-table_176474-3346.jpg?_wi=2",
              imageAlt: "Golden saffron rice with tahdig",
            },
            {
              id: "indian-main",
              name: "Biryani - Spiced Rice Medley",
              price: "AED 80",
              variant: "Indian Favorite",
              imageSrc: "http://img.b2bpic.net/free-vector/gradient-indian-food-restaurant-landing-page_23-2149427391.jpg?_wi=2",
              imageAlt: "Aromatic biryani with spices",
            },
          ]}
          gridVariant="asymmetric-60-wide-40-narrow"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          carouselMode="buttons"
          ariaLabel="Main courses section"
          containerClassName="main-courses-section"
          cardNameClassName="text-lg font-playfair font-bold text-dark-green"
          cardPriceClassName="text-xl font-bold text-gold"
        />
      </div>

      {/* Footer */}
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
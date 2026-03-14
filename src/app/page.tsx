"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroBillboardGallery from "@/components/sections/hero/HeroBillboardGallery";
import FeatureCardMedia from "@/components/sections/feature/FeatureCardMedia";
import ProductCardFour from "@/components/sections/product/ProductCardFour";
import TestimonialCardOne from "@/components/sections/testimonial/TestimonialCardOne";
import ContactText from "@/components/sections/contact/ContactText";
import TextAbout from "@/components/sections/about/TextAbout";
import FooterBaseCard from "@/components/sections/footer/FooterBaseCard";
import { Sparkles, Star, Award } from "lucide-react";

export default function HomePage() {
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

      {/* Hero Section */}
      <div id="hero-home" data-section="hero-home" className="mx-auto px-4 md:px-6">
        <HeroBillboardGallery
          title="An Authentic Taste of Emirati & International Cuisine"
          description="Step into our historic restaurant nestled in old Dubai, where traditional architecture meets culinary excellence. Experience the warmth of heritage and the freshness of our carefully curated menu."
          background={{ variant: "radial-gradient" }}
          tag="Heritage Dining"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[
            { text: "Reserve Now", href: "#reservation" },
            { text: "Explore Menu", href: "/menu" },
          ]}
          buttonAnimation="slide-up"
          mediaItems={[
            {
              imageSrc: "http://img.b2bpic.net/free-photo/beautiful-castle-architecture_23-2150754845.jpg?_wi=1",
              imageAlt: "Old House Restaurant Interior with Traditional Emirati Décor",
            },
          ]}
          mediaAnimation="opacity"
          ariaLabel="Hero section showcasing Old House Restaurant"
          className="hero-luxury-restaurant"
          containerClassName="hero-container-luxury"
          titleClassName="text-5xl font-playfair font-bold text-dark-green"
          descriptionClassName="text-lg text-dark-green opacity-90"
        />
      </div>

      {/* Why Choose Us Section */}
      <div id="features-why-choose" data-section="features-why-choose" className="mx-auto px-4 md:px-6">
        <FeatureCardMedia
          title="Why Choose Old House Restaurant"
          description="We pride ourselves on delivering an exceptional dining experience rooted in tradition, quality, and genuine hospitality."
          features={[
            {
              id: "service",
              title: "Exceptional Service",
              description: "Our professional team ensures every guest feels welcomed and cared for, with attentive service that honors your dining experience.",
              tag: "Premium Service",
              imageSrc: "http://img.b2bpic.net/free-photo/beautiful-castle-architecture_23-2150754845.jpg?_wi=2",
              imageAlt: "Premium service icon",
            },
            {
              id: "fresh",
              title: "Fresh & Generous Portions",
              description: "Every dish is prepared with the freshest ingredients sourced daily. Our generous portions reflect our commitment to value and satisfaction.",
              tag: "Quality Assured",
              imageSrc: "http://img.b2bpic.net/free-photo/top-view-delicious-dish-assortment_23-2148494029.jpg?_wi=1",
              imageAlt: "Fresh ingredients icon",
            },
            {
              id: "heritage",
              title: "Unique Heritage Ambiance",
              description: "Dine surrounded by stunning traditional Emirati architecture, intricate mashrabiya windows, and ornate wooden details that transport you through time.",
              tag: "Cultural Experience",
              imageSrc: "http://img.b2bpic.net/free-vector/elegant-arabic-pattern_1111-218.jpg?_wi=1",
              imageAlt: "Heritage architecture icon",
            },
            {
              id: "affordable",
              title: "Affordable Luxury",
              description: "Experience premium dining without the premium price tag. We believe heritage and quality should be accessible to everyone.",
              tag: "Best Value",
              imageSrc: "http://img.b2bpic.net/free-photo/beautiful-castle-architecture_23-2150754845.jpg?_wi=3",
              imageAlt: "Affordable pricing icon",
            },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          tag="Our Strengths"
          tagAnimation="slide-up"
          carouselMode="buttons"
          ariaLabel="Why Choose Old House Restaurant features section"
          containerClassName="features-why-choose"
          cardTitleClassName="text-2xl font-playfair font-bold text-dark-green"
          cardDescriptionClassName="text-base text-dark-green"
        />
      </div>

      {/* Food Highlights Section */}
      <div id="food-highlights" data-section="food-highlights" className="mx-auto px-4 md:px-6">
        <ProductCardFour
          title="Our Culinary Specialties"
          description="Discover the finest dishes that showcase our commitment to authentic Emirati, Persian, Indian, and international cuisine."
          tag="Featured Dishes"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          products={[
            {
              id: "fresh-fish",
              name: "Grilled Fresh Fish",
              price: "AED 85",
              variant: "Seafood Specialty",
              imageSrc: "http://img.b2bpic.net/free-photo/top-view-delicious-dish-assortment_23-2148494029.jpg?_wi=2",
              imageAlt: "Fresh grilled fish with traditional spices",
            },
            {
              id: "emirati-plate",
              name: "Traditional Emirati Feast",
              price: "AED 95",
              variant: "Heritage Cuisine",
              imageSrc: "http://img.b2bpic.net/free-photo/mushrooms-sauce-with-fried-fries_140725-2814.jpg?_wi=1",
              imageAlt: "Authentic Emirati meal platter",
            },
            {
              id: "grilled-meats",
              name: "Premium Grilled Meats",
              price: "AED 110",
              variant: "BBQ Selection",
              imageSrc: "http://img.b2bpic.net/free-photo/lamb-kebab-rice-pepper-onion-tomato-side-view_140725-11282.jpg?_wi=1",
              imageAlt: "Assorted grilled meat kebabs",
            },
            {
              id: "persian-rice",
              name: "Persian Saffron Rice",
              price: "AED 75",
              variant: "Persian Special",
              imageSrc: "http://img.b2bpic.net/free-photo/top-view-dushpara-with-pomegranate-seeds-vinegar-dough-board-table_176474-3346.jpg?_wi=1",
              imageAlt: "Aromatic Persian saffron rice",
            },
            {
              id: "indian-curry",
              name: "Spiced Indian Curry",
              price: "AED 80",
              variant: "Indian Specialty",
              imageSrc: "http://img.b2bpic.net/free-vector/gradient-indian-food-restaurant-landing-page_23-2149427391.jpg?_wi=1",
              imageAlt: "Aromatic Indian curry with rice",
            },
          ]}
          gridVariant="asymmetric-60-wide-40-narrow"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          carouselMode="buttons"
          ariaLabel="Food highlights and specialties section"
          containerClassName="food-highlights-section"
          cardNameClassName="text-lg font-playfair font-bold text-dark-green"
          cardPriceClassName="text-xl font-bold text-gold"
        />
      </div>

      {/* Testimonials Section */}
      <div id="testimonials" data-section="testimonials" className="mx-auto px-4 md:px-6">
        <TestimonialCardOne
          title="Guest Stories"
          description="Hear from our cherished guests about their unforgettable dining experiences at Old House Restaurant."
          tag="Guest Reviews"
          tagIcon={Star}
          tagAnimation="slide-up"
          testimonials={[
            {
              id: "testimonial-1",
              name: "Sarah Al Mansouri",
              role: "Frequent Guest",
              company: "Dubai",
              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/two-barkeepers-with-cake_23-2147821205.jpg?_wi=1",
              imageAlt: "Guest portrait",
            },
            {
              id: "testimonial-2",
              name: "Ahmed bin Mohammed",
              role: "Business Owner",
              company: "Abu Dhabi",
              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/two-barkeepers-with-cake_23-2147821205.jpg?_wi=2",
              imageAlt: "Guest portrait",
            },
            {
              id: "testimonial-3",
              name: "Fatima Al Ketbi",
              role: "Food Blogger",
              company: "Dubai",
              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/two-barkeepers-with-cake_23-2147821205.jpg?_wi=3",
              imageAlt: "Guest portrait",
            },
            {
              id: "testimonial-4",
              name: "Mohammed Hassan",
              role: "Family Gatherings",
              company: "Dubai",
              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/two-barkeepers-with-cake_23-2147821205.jpg?_wi=4",
              imageAlt: "Guest portrait",
            },
            {
              id: "testimonial-5",
              name: "Layla Khalil",
              role: "Special Events Host",
              company: "Dubai",
              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/two-barkeepers-with-cake_23-2147821205.jpg?_wi=5",
              imageAlt: "Guest portrait",
            },
            {
              id: "testimonial-6",
              name: "Rashid Al Maktoum",
              role: "Heritage Enthusiast",
              company: "Dubai",
              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/two-barkeepers-with-cake_23-2147821205.jpg?_wi=6",
              imageAlt: "Guest portrait",
            },
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          carouselMode="buttons"
          ariaLabel="Guest testimonials section"
          containerClassName="testimonials-section"
          nameClassName="text-lg font-playfair font-bold text-dark-green"
          roleClassName="text-sm text-gold"
        />
      </div>

      {/* Reservation CTA Section */}
      <div id="reservation-cta" data-section="reservation-cta" className="mx-auto px-4 md:px-6">
        <ContactText
          text="Ready to experience the magic of Old House Restaurant? Reserve your table today and join us for an unforgettable evening of authentic cuisine and heritage charm."
          background={{ variant: "radial-gradient" }}
          useInvertedBackground={false}
          animationType="background-highlight"
          buttons={[
            { text: "Book a Table Now", href: "/menu" },
            { text: "Call +971 4 123 4567", href: "tel:+97141234567" },
          ]}
          ariaLabel="Reservation call to action section"
          containerClassName="reservation-cta-section"
          textClassName="text-3xl font-playfair font-bold text-dark-green"
        />
      </div>

      {/* About Section */}
      <div id="about-home" data-section="about-home" className="mx-auto px-4 md:px-6">
        <TextAbout
          tag="Our Story"
          tagIcon={Award}
          tagAnimation="slide-up"
          title="A Hidden Gem in Historic Old Dubai"
          buttons={[
            { text: "Explore Our Heritage", href: "/about" },
            { text: "View Gallery", href: "/gallery" },
          ]}
          buttonAnimation="slide-up"
          useInvertedBackground={false}
          ariaLabel="About section on home page"
          containerClassName="about-home-section"
          titleClassName="text-4xl font-playfair font-bold text-dark-green"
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
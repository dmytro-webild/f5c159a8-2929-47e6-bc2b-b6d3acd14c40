"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import FeatureCardMedia from '@/components/sections/feature/FeatureCardMedia';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import { ShipWheel } from 'lucide-react';

export default function HomePage() {
  const navItems = [
    { name: "Home", id: "/" },
    { name: "Menu", id: "/menu" },
    { name: "About Us", id: "/about" },
    { name: "Gallery", id: "/gallery" },
    { name: "Reservations", id: "/reservations" },
    { name: "Contact", id: "/contact" },
  ];

  return (
    <ThemeProvider
      defaultButtonVariant="directional-hover"
      defaultTextAnimation="reveal-blur"
      borderRadius="rounded"
      contentWidth="mediumSmall"
      sizing="largeSizeMediumTitles"
      background="fluid"
      cardStyle="layered-gradient"
      primaryButtonStyle="radial-glow"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="semibold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleCentered
          brandName="The Coast"
          logoSrc="http://img.b2bpic.net/free-vector/decorative-vintage-salor-badges_23-2147552099.jpg"
          logoAlt="luxury restaurant logo minimal"
          navItems={navItems}
          button={{
            text: "WhatsApp Us",            href: "https://wa.me/918886932727"}}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplit
          title="Experience Coastal Dining at Its Finest"
          description="Fresh flavors, ocean views, unforgettable moments at The Coast, Visakhapatnam."
          background={{ variant: "radial-gradient" }}
          buttons={[
            { text: "Reserve a Table", href: "/reservations" },
            { text: "Explore Menu", href: "/menu" },
            { text: "WhatsApp Us", href: "https://wa.me/918886932727" },
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/miami-bayside-marketplace_23-2151599513.jpg"
          imageAlt="cinematic beachfront restaurant sunset"
          mediaAnimation="slide-up"
          useInvertedBackground={false}
          imagePosition="right"
        />
      </div>

      <div id="trust-features" data-section="trust-features">
        <FeatureCardMedia
          title="A Legacy of Culinary Excellence"
          description="The Coast delivers an unparalleled dining experience."
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={false}
          features={[
            {
              id: "rating",              title: "4.2 Star Customer Rating",              description: "Consistently high ratings from delighted patrons on Google and other platforms.",              tag: "Trusted",              imageSrc: "http://img.b2bpic.net/free-photo/flat-lay-vegetables-basket-plate_23-2148643049.jpg",              imageAlt: "Four point two star rating icon"},
            {
              id: "location",              title: "Prime Beachfront Location",              description: "Dine with breathtaking views of the Bay of Bengal, a truly unique experience.",              tag: "Scenic",              imageSrc: "http://img.b2bpic.net/free-photo/decorated-with-floral-compositions-wedding-celebration-table-with-brown-chiavari-chairs-guests-seats-outdoors-gardens_8353-10889.jpg",              imageAlt: "Beachfront restaurant view"},
            {
              id: "cuisine",              title: "Fresh Coastal Cuisine",              description: "Savor authentic flavors crafted from the freshest local seafood and ingredients.",              tag: "Gourmet",              imageSrc: "http://img.b2bpic.net/free-photo/top-view-chicken-with-cheese-plate-wood-board-spices-wooden-spoons-notepad-grey-table_140725-85352.jpg",              imageAlt: "Fresh coastal cuisine dish"},
            {
              id: "family",              title: "Family Friendly Atmosphere",              description: "A welcoming environment perfect for all ages, creating cherished memories.",              tag: "Welcoming",              imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-kids-drinking-juice_23-2148910366.jpg?_wi=1",              imageAlt: "Family dining happily"},
          ]}
        />
      </div>

      <div id="about-preview" data-section="about-preview">
        <TestimonialAboutCard
          tag="Our Story"
          title="An Elegant Introduction to The Coast"
          description="Nestled on the serene Beach Road of Visakhapatnam, The Coast is more than a restaurant—it's an escape. We invite you to a world where culinary artistry meets breathtaking sea views."
          subdescription="Our commitment to quality food and unparalleled hospitality ensures every visit is an unforgettable moment. From the freshest catch to the finest ingredients, we craft dishes that tell a story of the sea and our passion for excellence."
          icon={ShipWheel}
          imageSrc="http://img.b2bpic.net/free-photo/businesswoman-walking_23-2148006230.jpg"
          imageAlt="elegant restaurant exterior modern architecture"
          mediaAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="featured-dishes" data-section="featured-dishes">
        <ProductCardFour
          title="Featured Culinary Delights"
          description="Indulge in our chef's signature creations and freshest seafood specials."
          textboxLayout="default"
          gridVariant="two-columns-alternating-heights"
          animationType="slide-up"
          useInvertedBackground={false}
          products={[
            {
              id: "featured-1",              name: "Gourmet Fish Curry",              price: "₹650",              variant: "Seafood Specialty",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EiNiViKz3iynwjb0r5iPpUu3U6/uploaded-1780657598864-iga4ji1o.jpg",              imageAlt: "User provided image"},
            {
              id: "featured-2",              name: "Spicy Chicken Starters",              price: "₹480",              variant: "Chef's Recommendation",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EiNiViKz3iynwjb0r5iPpUu3U6/uploaded-1780657598864-frtuouqw.jpg",              imageAlt: "User provided image"},
            {
              id: "featured-3",              name: "Grilled Lemon Butter Prawns",              price: "₹790",              variant: "Signature Dish",              imageSrc: "http://img.b2bpic.net/free-photo/top-view-shrimp-ready-be-cooked_23-2150238991.jpg",              imageAlt: "grilled prawns gourmet appetizer"},
            {
              id: "featured-4",              name: "Coastal Crab Masala",              price: "₹850",              variant: "Regional Favorite",              imageSrc: "http://img.b2bpic.net/free-photo/top-view-crawfish-plates_23-2150346609.jpg",              imageAlt: "spicy crab curry Indian coastal"},
            {
              id: "featured-5",              name: "Pan-Seared Lobster",              price: "₹1200",              variant: "Premium Seafood",              imageSrc: "http://img.b2bpic.net/free-photo/seafood-crab-salad-with-fresh-parmesan-crackers-greenery-inside-white-plate_114579-1799.jpg",              imageAlt: "luxury lobster thermidor plate"},
            {
              id: "featured-6",              name: "Herb Roasted Chicken",              price: "₹690",              variant: "Healthy Option",              imageSrc: "http://img.b2bpic.net/free-photo/delicious-crispy-fried-chicken-isolated-white-surface_1303-24998.jpg",              imageAlt: "gourmet grilled chicken breast"},
          ]}
        />
      </div>

      <div id="customer-reviews" data-section="customer-reviews">
        <TestimonialCardOne
          title="What Our Guests Say"
          description="Hear from our happy customers about their unforgettable dining experiences."
          textboxLayout="default"
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          useInvertedBackground={false}
          testimonials={[
            {
              id: "1",              name: "Priya Sharma",              role: "Food Enthusiast",              company: "Vizag Local",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/person-happy-woman-clanging-glasses-wine-table-cafe_23-2148016787.jpg",              imageAlt: "happy customer dining beach"},
            {
              id: "2",              name: "Rahul Kapoor",              role: "Travel Blogger",              company: "ExploreIndia",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/people-cheering-with-wine-glasses-luxurious-restaurant_23-2150517422.jpg",              imageAlt: "couple enjoying romantic dinner"},
            {
              id: "3",              name: "Anjali Singh",              role: "Family Visitor",              company: "Happy Family",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/pretty-blonde-woman-sitting-cafe_273609-5132.jpg",              imageAlt: "woman having coffee cafe"},
            {
              id: "4",              name: "David Miller",              role: "International Tourist",              company: "Global Explorers",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-kids-drinking-juice_23-2148910366.jpg?_wi=2",              imageAlt: "family dining beachfront restaurant"},
            {
              id: "5",              name: "Sneha Reddy",              role: "Culinary Critic",              company: "TasteMakers",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/chef-cooking-kitchen-while-wearing-professional-attire_23-2151208326.jpg",              imageAlt: "chef praising restaurant food"},
          ]}
        />
      </div>

      <div id="faq-section" data-section="faq-section">
        <FaqSplitText
          sideTitle="Frequently Asked Questions"
          sideDescription="Find quick answers to common questions about dining at The Coast."
          faqsAnimation="blur-reveal"
          useInvertedBackground={false}
          faqs={[
            {
              id: "faq1",              title: "Do I need a reservation?",              content: "Reservations are highly recommended, especially during peak hours and weekends, to ensure you get a table with the best view. You can book online or via WhatsApp."},
            {
              id: "faq2",              title: "Is there parking available?",              content: "Yes, we offer complimentary valet parking for our guests. Please inform our staff upon arrival."},
            {
              id: "faq3",              title: "Do you cater to dietary restrictions?",              content: "Absolutely. Our chefs are happy to accommodate most dietary restrictions and allergies. Please inform us when making your reservation or upon arrival."},
            {
              id: "faq4",              title: "What are your operating hours?",              content: "We are open from 11:00 AM to 11:00 PM, Tuesday to Sunday. We are closed on Mondays."},
            {
              id: "faq5",              title: "Can I host private events at The Coast?",              content: "Yes, we have exclusive spaces perfect for private events, celebrations, and corporate gatherings. Please contact us to discuss your requirements and customize your event."},
          ]}
        />
      </div>

      <div id="reservation-cta" data-section="reservation-cta">
        <ContactSplitForm
          title="Secure Your Table at The Coast"
          description="Experience fine dining with ocean views. Book your unforgettable moment now."
          inputs={[
            { name: "fullName", type: "text", placeholder: "Your Full Name", required: true },
            { name: "phone", type: "tel", placeholder: "Phone Number", required: true },
            { name: "email", type: "email", placeholder: "Email Address", required: true },
          ]}
          textarea={{
            name: "specialRequests",            placeholder: "Special Requests (e.g., dietary needs, anniversary)",            rows: 4,
          }}
          buttonText="Book Now"
          imageSrc="http://img.b2bpic.net/free-photo/round-table-arrangement-restaurant_23-2147936225.jpg"
          imageAlt="elegant restaurant interior blur"
          mediaPosition="left"
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterSimple
          columns={[
            {
              title: "Quick Links",              items: [
                { label: "Home", href: "/" },
                { label: "Menu", href: "/menu" },
                { label: "About Us", href: "/about" },
                { label: "Gallery", href: "/gallery" },
              ],
            },
            {
              title: "Reservations",              items: [
                { label: "Book a Table", href: "/reservations" },
                { label: "WhatsApp Us", href: "https://wa.me/918886932727" },
                { label: "Private Events", href: "/contact" },
              ],
            },
            {
              title: "Contact",              items: [
                { label: "Address: Gudlavani Palem, Beach Road, Sagar Nagar, Visakhapatnam", href: "#" },
                { label: "Phone: +91 88869 32727", href: "tel:+918886932727" },
                { label: "Email: info@thecoast.com", href: "mailto:info@thecoast.com" },
              ],
            },
          ]}
          bottomLeftText="© 2024 The Coast. All rights reserved."
          bottomRightText="Crafted with Passion"
        />
      </div>
    </ThemeProvider>
  );
}
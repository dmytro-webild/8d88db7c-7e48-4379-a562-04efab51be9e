"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FeatureCardSixteen from '@/components/sections/feature/FeatureCardSixteen';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="mediumSmall"
        sizing="largeSmall"
        background="fluid"
        cardStyle="gradient-mesh"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="solid"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Services",          id: "services"},
        {
          name: "Process",          id: "process"},
        {
          name: "Reviews",          id: "reviews"},
        {
          name: "Contact",          id: "quote"},
      ]}
      brandName="J and L Powerwashing"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitTestimonial
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars"}}
      title="Make your home look cleaner, brighter, and expensive."
      description="Premium exterior cleaning that delivers polished results with the communication and reliability you deserve."
      testimonials={[
        {
          name: "Sarah Johnson",          handle: "@sarahj",          testimonial: "Very polite, on time, and committed to making everything perfect.",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-woman-cafe-with-laptop_273609-12858.jpg?_wi=1"},
        {
          name: "Michael Chen",          handle: "@mchen",          testimonial: "Very fast and thorough window cleaning. Friendly, efficient, and excellent service.",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-man-with-cleaning-equipment-living-room_329181-649.jpg?_wi=1"},
        {
          name: "Emily Rodriguez",          handle: "@emilyrod",          testimonial: "Quick and efficient. Beautiful results. Prompt and courteous.",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiley-woman-office-holding-tablet_23-2148356266.jpg?_wi=1"},
        {
          name: "David Kim",          handle: "@dkim",          testimonial: "Excellent, professional, and a great value. Highly recommend.",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiley-colleagues-discussing-break-time_23-2149308452.jpg?_wi=1"},
        {
          name: "Jessica Lee",          handle: "@jessl",          testimonial: "My home exterior looks brand new. The transformation is incredible.",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-woman-cafe-with-laptop_273609-12858.jpg?_wi=2"},
      ]}
      buttons={[
        {
          text: "Get a Quote",          href: "#quote"},
        {
          text: "Our Services",          href: "#services"},
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/happy-young-beautiful-woman-using-her-smart-phone-walking-city-street_1328-3521.jpg?_wi=1"
      imageAlt="Professional powerwashing service on residential property"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-woman-cafe-with-laptop_273609-12858.jpg",          alt: "Sarah J"},
        {
          src: "http://img.b2bpic.net/free-photo/smiling-man-with-cleaning-equipment-living-room_329181-649.jpg",          alt: "Michael C"},
        {
          src: "http://img.b2bpic.net/free-photo/smiley-woman-office-holding-tablet_23-2148356266.jpg",          alt: "Emily R"},
        {
          src: "http://img.b2bpic.net/free-photo/smiley-colleagues-discussing-break-time_23-2149308452.jpg",          alt: "David K"},
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-woman-cafe-with-laptop_273609-12858.jpg",          alt: "Jessica L"},
      ]}
      marqueeItems={[
        {
          type: "text",          text: "Professional Service"},
        {
          type: "text",          text: "Eco-Friendly Cleaning"},
        {
          type: "text",          text: "Licensed & Insured"},
        {
          type: "text",          text: "Satisfaction Guaranteed"},
        {
          type: "text",          text: "Luxury Results"},
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardSixteen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      negativeCard={{
        items: [
          "Roof Washing",          "Fence & Deck Cleaning",          "Full Property Packages"],
      }}
      positiveCard={{
        items: [
          "Window Cleaning",          "House Soft Washing",          "Concrete Cleaning"],
      }}
      title="Premium Exterior Care Services"
      description="We offer a wide range of cleaning services designed to restore your home's curb appeal safely and efficiently."
    />
  </div>

  <div id="process" data-section="process">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "p1",          value: "01",          title: "Request a Quote",          description: "Tell us what you need cleaned and we'll guide you to the right service.",          imageSrc: "http://img.b2bpic.net/free-photo/low-angle-woman-working-as-plumber_23-2150746410.jpg"},
        {
          id: "p2",          value: "02",          title: "Get Scheduled",          description: "We make booking simple and communicate clearly every step of the way.",          imageSrc: "http://img.b2bpic.net/free-photo/handsomen-man-black-sweater-washing-his-car_1157-35955.jpg?_wi=1"},
        {
          id: "p3",          value: "03",          title: "Enjoy Results",          description: "Get that polished, high-end clean that makes the whole home feel refreshed.",          imageSrc: "http://img.b2bpic.net/free-photo/casual-male-riding-bicycle-outdoors_23-2148687401.jpg"},
      ]}
      title="The Premium Experience"
      description="Our streamlined process ensures you get the results you want with zero stress."
    />
  </div>

  <div id="reviews" data-section="reviews">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "tr1",          title: "Excellent Service",          quote: "Very polite, on time, and committed to making everything perfect.",          name: "Sarah Johnson",          role: "Homeowner",          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-woman-cafe-with-laptop_273609-12858.jpg?_wi=3"},
        {
          id: "tr2",          title: "Fast and Reliable",          quote: "Very fast and thorough window cleaning. Friendly and efficient.",          name: "Michael Chen",          role: "Homeowner",          imageSrc: "http://img.b2bpic.net/free-photo/smiling-man-with-cleaning-equipment-living-room_329181-649.jpg?_wi=2"},
        {
          id: "tr3",          title: "Professional Results",          quote: "Quick and efficient. Beautiful results. Prompt and courteous.",          name: "Emily Rodriguez",          role: "Homeowner",          imageSrc: "http://img.b2bpic.net/free-photo/smiley-woman-office-holding-tablet_23-2148356266.jpg?_wi=2"},
        {
          id: "tr4",          title: "Great Value",          quote: "Excellent, professional, and a great value. Highly recommend.",          name: "David Kim",          role: "Homeowner",          imageSrc: "http://img.b2bpic.net/free-photo/smiley-colleagues-discussing-break-time_23-2149308452.jpg?_wi=2"},
        {
          id: "tr5",          title: "Game Changer",          quote: "The best exterior cleaning experience I have ever had. Professional.",          name: "Jessica Lee",          role: "Homeowner",          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-woman-cafe-with-laptop_273609-12858.jpg?_wi=4"},
      ]}
      title="What Homeowners Say"
      description="See why our clients recommend us to their neighbors and friends."
    />
  </div>

  <div id="quote" data-section="quote">
      <ContactSplitForm
      title="Request Your Free Estimate"
      description="Provide your details below to receive a custom quote for our premium services."
      inputs={[
        { name: "firstName", type: "text", placeholder: "First Name", required: true },
        { name: "lastName", type: "text", placeholder: "Last Name", required: true },
        { name: "email", type: "email", placeholder: "Email Address", required: true },
        { name: "phone", type: "tel", placeholder: "Phone Number", required: true },
        { name: "address", type: "text", placeholder: "Property Address", required: true }
      ]}
      textarea={{ name: "description", placeholder: "Please describe the service you need.", rows: 4, required: true }}
      useInvertedBackground={false}
      buttonText="Submit Request"
      imageSrc="http://img.b2bpic.net/free-photo/handsomen-man-black-sweater-washing-his-car_1157-35955.jpg?_wi=2"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/happy-young-beautiful-woman-using-her-smart-phone-walking-city-street_1328-3521.jpg?_wi=2"
      imageAlt="J and L Powerwashing logo"
      columns={[
        {
          title: "Navigation",          items: [
            {
              label: "Services",              href: "#services"},
            {
              label: "Reviews",              href: "#reviews"},
            {
              label: "Quote",              href: "#quote"},
          ],
        },
        {
          title: "Legal",          items: [
            {
              label: "Privacy Policy",              href: "#"},
            {
              label: "Terms of Service",              href: "#"},
          ],
        },
      ]}
      copyrightText="© 2025 J and L Powerwashing. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}

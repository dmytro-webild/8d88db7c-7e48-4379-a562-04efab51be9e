"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import { CheckCircle } from "lucide-react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FeatureCardSix from '@/components/sections/feature/FeatureCardSix';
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
        { name: "Services", id: "services" },
        { name: "Process", id: "process" },
        { name: "Reviews", id: "reviews" },
        { name: "Contact", id: "quote" },
      ]}
      brandName="J and L Powerwashing"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitTestimonial
      useInvertedBackground={false}
      background={{ variant: "gradient-bars" }}
      title="Restore Your Home’s Curb Appeal, Instantly."
      description="Premium exterior cleaning that delivers polished results with the communication and reliability you deserve."
      testimonials={[
        { name: "Sarah Johnson", handle: "@sarahj", testimonial: "Very polite, on time, and committed to making everything perfect.", rating: 5 },
        { name: "Michael Chen", handle: "@mchen", testimonial: "Very fast and thorough window cleaning. Friendly, efficient, and excellent service.", rating: 5 },
        { name: "Emily Rodriguez", handle: "@emilyrod", testimonial: "Quick and efficient. Beautiful results. Prompt and courteous.", rating: 5 },
        { name: "David Kim", handle: "@dkim", testimonial: "Excellent, professional, and a great value. Highly recommend.", rating: 5 },
        { name: "Jessica Lee", handle: "@jessl", testimonial: "My home exterior looks brand new. The transformation is incredible.", rating: 5 },
      ]}
      buttons={[
        { text: "Get a Quote", href: "#quote" },
        { text: "View Our Process", href: "#process" },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/happy-young-beautiful-woman-using-her-smart-phone-walking-city-street_1328-3521.jpg?_wi=1"
      imageAlt="Professional powerwashing service on residential property"
      mediaAnimation="slide-up"
      avatarText="Trusted by 500+ local homeowners"
      marqueeItems={[
        { type: "text", text: "Professional Service" },
        { type: "text", text: "Eco-Friendly Cleaning" },
        { type: "text", text: "Licensed & Insured" },
        { type: "text", text: "Satisfaction Guaranteed" },
        { type: "text", text: "Luxury Results" },
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardSix
      textboxLayout="inline-image"
      useInvertedBackground={false}
      tag="Our Promise"
      tagIcon={CheckCircle}
      features={[
          { id: 1, title: "Window Cleaning", description: "Crystal clear views with our streak-free professional window cleaning.", imageSrc: "http://img.b2bpic.net/free-photo/happy-young-beautiful-woman-using-her-smart-phone-walking-city-street_1328-3521.jpg?_wi=1" },
          { id: 2, title: "House Soft Washing", description: "Gentle yet effective cleaning for a pristine home exterior.", imageSrc: "http://img.b2bpic.net/free-photo/low-angle-woman-working-as-plumber_23-2150746410.jpg?_wi=1" },
          { id: 3, title: "Concrete, Deck, and Fence Cleaning", description: "Deep cleaning for driveways, decks, and outdoor surfaces.", imageSrc: "http://img.b2bpic.net/free-photo/casual-male-riding-bicycle-outdoors_23-2148687401.jpg?_wi=1" },
          { id: 4, title: "Roof Washing", description: "Safe, effective roof cleaning to extend the life of your shingles.", imageSrc: "http://img.b2bpic.net/free-photo/happy-young-beautiful-woman-using-her-smart-phone-walking-city-street_1328-3521.jpg?_wi=1" },
          { id: 5, title: "Gutter Brightening", description: "Restore the shine to your gutters with our professional brightening process.", imageSrc: "http://img.b2bpic.net/free-photo/low-angle-woman-working-as-plumber_23-2150746410.jpg?_wi=1" },
          { id: 6, title: "Screen Repair", description: "Expert screen repair services to get your windows and doors back in top shape.", imageSrc: "http://img.b2bpic.net/free-photo/casual-male-riding-bicycle-outdoors_23-2148687401.jpg?_wi=1" }
      ]}
      title="Premium Exterior Care Services"
      description="We offer a comprehensive range of exterior cleaning services to restore your home's curb appeal with professional, high-quality care."
    />
  </div>

  <div id="process" data-section="process">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "p1", value: "01", title: "Request a Quote", description: "Tell us what you need cleaned and we'll guide you to the right service.", imageSrc: "http://img.b2bpic.net/free-photo/low-angle-woman-working-as-plumber_23-2150746410.jpg?_wi=2"
        },
        {
          id: "p2", value: "02", title: "Get Scheduled", description: "We make booking simple and communicate clearly every step of the way.", imageSrc: "http://img.b2bpic.net/free-photo/handsomen-man-black-sweater-washing-his-car_1157-35955.jpg?_wi=1"
        },
        {
          id: "p3", value: "03", title: "Enjoy Results", description: "Get that polished, high-end clean that makes the whole home feel refreshed.", imageSrc: "http://img.b2bpic.net/free-photo/casual-male-riding-bicycle-outdoors_23-2148687401.jpg?_wi=2"
        },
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
        { id: "tr1", title: "Excellent Service", quote: "Very polite, on time, and committed to making everything perfect.", name: "Sarah Johnson", role: "Homeowner" },
        { id: "tr2", title: "Fast and Reliable", quote: "Very fast and thorough window cleaning. Friendly and efficient.", name: "Michael Chen", role: "Homeowner" },
        { id: "tr3", title: "Professional Results", quote: "Quick and efficient. Beautiful results. Prompt and courteous.", name: "Emily Rodriguez", role: "Homeowner" },
        { id: "tr4", title: "Great Value", quote: "Excellent, professional, and a great value. Highly recommend.", name: "David Kim", role: "Homeowner" },
        { id: "tr5", title: "Game Changer", quote: "The best exterior cleaning experience I have ever had. Professional.", name: "Jessica Lee", role: "Homeowner" },
      ]}
      title="What Homeowners Say"
      description="See why our clients recommend us to their neighbors and friends."
    />
  </div>

  <div id="quote" data-section="quote">
      <ContactSplitForm
      title="Get Your Free, No-Obligation Estimate"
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
          title: "Navigation", items: [
            { label: "Services", href: "#services" },
            { label: "Reviews", href: "#reviews" },
            { label: "Quote", href: "#quote" },
          ],
        },
        {
          title: "Legal", items: [
            { label: "Privacy Policy", href: "#" },
            { label: "Terms of Service", href: "#" },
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
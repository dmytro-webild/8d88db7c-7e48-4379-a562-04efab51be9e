"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import { CheckCircle, Zap, Phone } from "lucide-react";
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
        { name: "Specialized Services", id: "specialized-services" },
        { name: "Process", id: "process" },
        { name: "Reviews", id: "reviews" },
        { name: "Features", id: "/features" },
        { name: "Contact", id: "quote" },
      ]}
      brandName="J and L Powerwashing"
    />
  </div>

  <div id="logo" data-section="logo" className="flex flex-col items-center pt-32 pb-16">
    <div className="w-40 h-40 rounded-full overflow-hidden border-2 border-primary-cta mb-4 flex items-center justify-center">
      <img 
        src="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BjMR8G1lIuNsKCqf3T1LiY5Pqg/uploaded-1775004523061-95ingf4a.jpg" 
        alt="Company Logo" 
        className="w-full h-full object-cover"
      />
    </div>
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
        { text: "Call Now", onClick: () => window.location.href = 'tel:+15550000000' },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BjMR8G1lIuNsKCqf3T1LiY5Pqg/uploaded-1775004722722-lkxp1amq.jpg"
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
      className="h-auto"
      mediaWrapperClassName="flex flex-col gap-4"
      containerClassName="[&_div[data-webild-id='webild-1775003865218-0vgsd1mr7']]:h-4 [&_div[data-webild-id='webild-1775003865218-0vgsd1mr7']]:max-h-8"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardSix
      textboxLayout="inline-image"
      useInvertedBackground={false}
      tag="Our Core Services"
      tagIcon={CheckCircle}
      features={[
          { id: 1, title: "Window Cleaning", description: "Crystal clear views inside and out with our streak-free professional window cleaning. Not just the glass, complete 5 in 1 cleaning of all frames, tracks, sills, screens and glass. ", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BjMR8G1lIuNsKCqf3T1LiY5Pqg/uploaded-1775003583973-2kz0aw29.jpg?_wi=1" },
          { id: 2, title: "House Soft Washing", description: "Gentle yet effective cleaning for a pristine home exterior.", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BjMR8G1lIuNsKCqf3T1LiY5Pqg/uploaded-1775005086750-6c2d4dt7.jpg?_wi=1" },
          { id: 3, title: "Concrete, Deck, and Fence Cleaning", description: "Deep cleaning for driveways, decks, and outdoor surfaces.", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BjMR8G1lIuNsKCqf3T1LiY5Pqg/uploaded-1775005086750-vq3ug4x7.jpg?_wi=1" }
      ]}
      title="Premium Exterior Care Services"
      description="We offer a comprehensive range of exterior cleaning services to restore your home's curb appeal with professional, high-quality care."
    />
  </div>

  <div id="specialized-services" data-section="specialized-services">
      <FeatureCardSix
      textboxLayout="inline-image"
      useInvertedBackground={true}
      tag="Specialized Care"
      tagIcon={Zap}
      features={[
          { id: 1, title: "Roof Wash", description: "Extend the life of your roof with our safe, effective low-pressure cleaning treatment.", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BjMR8G1lIuNsKCqf3T1LiY5Pqg/uploaded-1775006583192-py2dghtg.jpg" },
          { id: 2, title: "Gutter Brightening", description: "Remove stubborn oxidation and tiger stripes from your gutters for a like-new look.", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BjMR8G1lIuNsKCqf3T1LiY5Pqg/uploaded-1775006957295-2f63lrg2.jpg" },
          { id: 3, title: "Screen Repair", description: "Restore damaged screens and improve visibility with our expert repair service.", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BjMR8G1lIuNsKCqf3T1LiY5Pqg/uploaded-1775006669592-ucvigtuv.jpg" }
      ]}
      title="Specialized Maintenance Solutions"
      description="Beyond standard cleaning, we offer dedicated services to address specific home maintenance needs."
    />
  </div>

  <div id="process" data-section="process">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "p1", value: "01", title: "Request a Quote", description: "Tell us what you need.", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BjMR8G1lIuNsKCqf3T1LiY5Pqg/uploaded-1775004722721-h96dc2i7.jpg"
        },
        {
          id: "p2", value: "02", title: "Get Scheduled", description: "We make booking simple.", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BjMR8G1lIuNsKCqf3T1LiY5Pqg/uploaded-1775004523061-bhomdimj.jpg"
        },
        {
          id: "p3", value: "03", title: "Enjoy Results", description: "Get that polished, high-end clean.", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BjMR8G1lIuNsKCqf3T1LiY5Pqg/uploaded-1775005086750-zoel0dot.jpg"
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
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BjMR8G1lIuNsKCqf3T1LiY5Pqg/uploaded-1775007169633-8qvo7tuq.jpg"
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
            { label: "Specialized Services", href: "#specialized-services" },
            { label: "Reviews", href: "#reviews" },
            { label: "Features", href: "/features" },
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
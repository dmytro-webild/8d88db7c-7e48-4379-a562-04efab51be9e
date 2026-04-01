"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import FeatureCardEight from '@/components/sections/feature/FeatureCardEight';

export default function FeaturesPage() {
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
        <NavbarLayoutFloatingOverlay
          navItems={[
            { name: "Services", id: "/#services" },
            { name: "Specialized Services", id: "/#specialized-services" },
            { name: "Process", id: "/#process" },
            { name: "Reviews", id: "/#reviews" },
            { name: "Features", id: "/features" },
            { name: "Contact", id: "/#quote" },
          ]}
          brandName="J and L Powerwashing"
        />
        
        <div className="pt-32 pb-16">
          <FeatureCardEight 
            title="Our Work Gallery"
            description="A look at some of the beautiful homes we've had the pleasure of servicing across our service areas."
            textboxLayout="default"
            features={[
              { id: 1, title: "Suburban Haven", description: "Complete exterior house wash and driveway cleaning.", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BjMR8G1lIuNsKCqf3T1LiY5Pqg/uploaded-1775005086750-6c2d4dt7.jpg" },
              { id: 2, title: "Brick Frontage", description: "Deep cleaning of brick walkway and siding restoration.", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BjMR8G1lIuNsKCqf3T1LiY5Pqg/uploaded-1775004722722-lkxp1amq.jpg" },
              { id: 3, title: "Modern Patio", description: "Refreshing hardscape areas with precision powerwashing.", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BjMR8G1lIuNsKCqf3T1LiY5Pqg/uploaded-1775005086750-vq3ug4x7.jpg" }
            ]}
          />
        </div>

        <FooterMedia
          imageSrc="http://img.b2bpic.net/free-photo/happy-young-beautiful-woman-using-her-smart-phone-walking-city-street_1328-3521.jpg?_wi=2"
          imageAlt="J and L Powerwashing logo"
          columns={[
            {
              title: "Navigation", items: [
                { label: "Services", href: "/#services" },
                { label: "Specialized Services", href: "/#specialized-services" },
                { label: "Reviews", href: "/#reviews" },
                { label: "Features", href: "/features" },
                { label: "Quote", href: "/#quote" },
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
      </ReactLenis>
    </ThemeProvider>
  );
}
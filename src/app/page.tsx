"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FeatureCardMedia from '@/components/sections/feature/FeatureCardMedia';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroSplitDualMedia from '@/components/sections/hero/HeroSplitDualMedia';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="mediumSmall"
        sizing="largeSmallSizeLargeTitles"
        background="grid"
        cardStyle="gradient-bordered"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="glass"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Products",
          id: "products",
        },
        {
          name: "Chat",
          id: "contact",
        },
      ]}
      brandName="WebAgency"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDualMedia
      background="gradient-bars"
      title="Transform Your Vision into Digital Reality"
      description="I build stunning, high-converting websites for businesses ready to scale. Let's start your project today."
      tag="Expert Web Development"
      buttons={[
        {
          text: "View My Work",
          href: "#products",
        },
        {
          text: "Chat With Me",
          href: "#contact",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BdC2sgJfzslL1uB6ihoX666bdu/modern-digital-agency-website-hero-showi-1774810575667-c644b60a.png",
          imageAlt: "Dashboard Interface",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BdC2sgJfzslL1uB6ihoX666bdu/a-high-tech-interface-mockup-floating-ov-1774810572668-cdc4bbf8.png",
          imageAlt: "Tech Workspace",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BdC2sgJfzslL1uB6ihoX666bdu/a-landing-page-design-for-an-e-commerce--1774810574123-468ea579.png?_wi=1",
          imageAlt: "Landing Page Design",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BdC2sgJfzslL1uB6ihoX666bdu/mobile-responsive-web-app-design-mockup--1774810572640-6aafea99.png?_wi=1",
          imageAlt: "Mobile App UI",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BdC2sgJfzslL1uB6ihoX666bdu/a-dashboard-for-a-saas-platform-showing--1774810574840-a76f1c40.png?_wi=1",
          imageAlt: "Data Analytics",
        },
      ]}
      mediaAnimation="slide-up"
      rating={5}
      ratingText="Top rated service by 50+ happy clients"
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Business Starter",
          price: "$999",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BdC2sgJfzslL1uB6ihoX666bdu/a-landing-page-design-for-an-e-commerce--1774810574123-468ea579.png?_wi=2",
        },
        {
          id: "p2",
          name: "Professional SaaS",
          price: "$2,499",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BdC2sgJfzslL1uB6ihoX666bdu/mobile-responsive-web-app-design-mockup--1774810572640-6aafea99.png?_wi=2",
        },
        {
          id: "p3",
          name: "Full Custom App",
          price: "$4,999",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BdC2sgJfzslL1uB6ihoX666bdu/a-dashboard-for-a-saas-platform-showing--1774810574840-a76f1c40.png?_wi=2",
        },
      ]}
      title="Our Website Solutions"
      description="Choose from our pre-built high-quality website templates or request a fully custom solution."
      tag="Shop Websites"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardMedia
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          title: "Modern Tech Stack",
          description: "Built using cutting-edge frameworks like React and Next.js.",
          tag: "Development",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BdC2sgJfzslL1uB6ihoX666bdu/person-using-a-laptop-for-modern-coding--1774810572625-7e58c58c.png",
        },
        {
          id: "f2",
          title: "SEO Optimized",
          description: "Optimized to rank high on search engines right out of the box.",
          tag: "Growth",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BdC2sgJfzslL1uB6ihoX666bdu/abstract-background-featuring-data-and-d-1774810572299-612edb78.png",
        },
        {
          id: "f3",
          title: "Stunning UI/UX",
          description: "Beautiful designs tailored for user retention and conversion.",
          tag: "Design",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BdC2sgJfzslL1uB6ihoX666bdu/close-up-shot-of-clean-design-work-on-a--1774810572595-03015f25.png",
        },
      ]}
      title="Why Work With Me"
      description="High performance, modern design, and ongoing support for your business needs."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Sarah J.",
          role: "CEO",
          testimonial: "The website built was absolutely incredible and doubled my traffic.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BdC2sgJfzslL1uB6ihoX666bdu/close-up-headshot-of-a-professional-busi-1774810572141-742a89d6.png?_wi=1",
        },
        {
          id: "t2",
          name: "Mark D.",
          role: "Entrepreneur",
          testimonial: "Super professional work and delivered on time. Highly recommended.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BdC2sgJfzslL1uB6ihoX666bdu/close-up-headshot-of-a-tech-entrepreneur-1774810571687-709aff84.png",
        },
        {
          id: "t3",
          name: "Emma L.",
          role: "Manager",
          testimonial: "Extremely satisfied with the custom UX design and functionality.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BdC2sgJfzslL1uB6ihoX666bdu/close-up-headshot-of-a-professional-proj-1774810571833-2d61f0db.png",
        },
        {
          id: "t4",
          name: "James P.",
          role: "Startup Founder",
          testimonial: "The best developer I have worked with so far. A truly seamless experience.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BdC2sgJfzslL1uB6ihoX666bdu/close-up-headshot-of-a-business-marketin-1774810572223-887a578f.png",
        },
        {
          id: "t5",
          name: "Lucas R.",
          role: "Marketing Director",
          testimonial: "Transformed our digital presence completely. Professional and creative.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BdC2sgJfzslL1uB6ihoX666bdu/close-up-headshot-of-a-professional-busi-1774810572141-742a89d6.png?_wi=2",
        },
      ]}
      title="Client Success Stories"
      description="Hear what our clients have to say about their experience working with our agency."
      tag="Social Proof"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Chat With Me Directly"
      description="Need help or want to discuss a new website project? Let's get in touch."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Tell me about your project or ask a question...",
        rows: 4,
      }}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BdC2sgJfzslL1uB6ihoX666bdu/a-friendly-modern-live-chat-support-inte-1774810572534-1a3509fb.png"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BdC2sgJfzslL1uB6ihoX666bdu/abstract-background-of-digital-connectio-1774810572546-053415b8.png"
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About",
              href: "#",
            },
            {
              label: "Services",
              href: "#",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "Chat Now",
              href: "#contact",
            },
            {
              label: "Pricing",
              href: "#products",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}

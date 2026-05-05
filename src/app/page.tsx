"use client"

import ReactLenis from "lenis/react";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import FeatureCardSix from '@/components/sections/feature/FeatureCardSix';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import BlogCardOne from '@/components/sections/blog/BlogCardOne';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import { Sparkles, Award, Beaker, TrendingUp, Heart, HelpCircle, BookOpen } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="bounce-effect"
      defaultTextAnimation="background-highlight"
      borderRadius="rounded"
      contentWidth="small"
      sizing="mediumLargeSizeLargeTitles"
      background="circleGradient"
      cardStyle="layered-gradient"
      primaryButtonStyle="radial-glow"
      secondaryButtonStyle="glass"
      headingFontWeight="semibold"
    >
      <ReactLenis root>
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="AURUM"
          navItems={[
            { name: "Collection", id: "products" },
            { name: "Heritage", id: "ingredients" },
            { name: "Stories", id: "blog" },
            { name: "Contact", id: "contact" }
          ]}
          button={{ text: "Shop Essence", href: "#products" }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardRotatedCarousel
          title="The Golden Aura of Rare Scents"
          description="Experience olfactory perfection through our curated collection of artisanal fragrances, designed to define your presence in every room."
          tag="Masterfully Curated"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          background={{ variant: "plain" }}
          buttons={[
            { text: "Discover Collection", href: "#products" },
            { text: "Our Philosophy", href: "#ingredients" }
          ]}
          buttonAnimation="slide-up"
          carouselItems={[
            { id: "1", imageSrc: "http://img.b2bpic.net/free-photo/cosmetic-bottle-with-luxurious-art-nouveau-inspired-sun-relief-background_23-2151420726.jpg", imageAlt: "Golden perfume bottle on velvet" },
            { id: "2", imageSrc: "http://img.b2bpic.net/free-photo/front-view-young-woman-with-prosthesis_23-2150589313.jpg", imageAlt: "Artisanal fragrance essence detail" },
            { id: "3", imageSrc: "http://img.b2bpic.net/free-photo/wine-glasses-with-drink-compote_23-2148150416.jpg", imageAlt: "Hand-blown glass bottle closeup" },
            { id: "4", imageSrc: "http://img.b2bpic.net/free-photo/front-view-perfume-bottle-small-white-picture-frame_140725-145541.jpg", imageAlt: "Sophisticated perfume display" },
            { id: "5", imageSrc: "http://img.b2bpic.net/free-photo/close-up-shot-cute-girl-golden-frame_23-2148331797.jpg", imageAlt: "Model wearing light fragrance" },
            { id: "6", imageSrc: "http://img.b2bpic.net/free-photo/top-view-floral-collection_23-2148921105.jpg", imageAlt: "Botanic raw materials for scent" }
          ]}
          autoPlay={true}
          autoPlayInterval={4000}
        />
        </div>

      <div id="social-proof" data-section="social-proof">
        <SocialProofOne
          title="Celebrating Excellence"
          description="Featured globally in the world's most prestigious style publications."
          names={["Vogue", "Luxury Daily", "Vanity Fair", "Architectural Digest", "The Cut"]}
          textboxLayout="default"
          useInvertedBackground={false}
          showCard={false}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardFour
          title="Timeless Fragrance Series"
          description="A collection of five signature scents, each capturing a unique narrative and mood."
          tag="The Boutique Selection"
          tagIcon={Award}
          tagAnimation="slide-up"
          products={[
            { id: "1", name: "Midnight Oud", price: "$240", variant: "Intense • Woody", imageSrc: "http://img.b2bpic.net/free-photo/sustainably-produced-alcoholic-beverage_23-2150162957.jpg", imageAlt: "Midnight Oud perfume" },
            { id: "2", name: "Celestial Rose", price: "$210", variant: "Floral • Delicate", imageSrc: "http://img.b2bpic.net/free-photo/everyday-bath-utensils-dark-marble-background_58702-17737.jpg", imageAlt: "Celestial Rose bottle" },
            { id: "3", name: "Solar Amber", price: "$195", variant: "Warm • Resinous", imageSrc: "http://img.b2bpic.net/free-photo/top-view-bottle-oils-with-copy-space_23-2148317663.jpg", imageAlt: "Solar Amber glass bottle" },
            { id: "4", name: "Velvet Iris", price: "$225", variant: "Powdery • Elegant", imageSrc: "http://img.b2bpic.net/free-photo/close-up-gladiolus-flower-details_23-2149417883.jpg", imageAlt: "Velvet Iris artisanal scent" }
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="ingredients" data-section="ingredients">
        <FeatureCardSix
          title="The Alchemy of Aurum"
          description="We believe in the sanctity of raw materials, harvesting only the finest elements for our long-lasting formulas."
          tag="Pure Ingredients"
          tagIcon={Beaker}
          tagAnimation="slide-up"
          features={[
            { title: "Sustainable Sourcing", description: "Hand-harvested botanicals from ethical farm partners.", imageSrc: "http://img.b2bpic.net/free-photo/tanned-hand-with-natural-manicure-with-jewerly-cute-silver-bracelet-holds-white-thai-flower-plumeria_343596-1604.jpg", imageAlt: "Harvesting florals" },
            { title: "Molecular Stability", description: "Modern techniques to ensure consistent, lasting aroma.", imageSrc: "http://img.b2bpic.net/free-photo/oriental-spices-small-bottles_23-2147684854.jpg", imageAlt: "Laboratory perfume formulation" },
            { title: "Expert Curation", description: "Master perfumers refining every single note.", imageSrc: "http://img.b2bpic.net/free-photo/portrait-elderly-man-pouring-liquid-into-jar_641386-823.jpg", imageAlt: "Master nose at work" }
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="influencers" data-section="influencers">
        <FeatureCardOne
          title="Modern Muses"
          description="Discover why trendsetters worldwide choose AURUM."
          tag="Icons"
          tagIcon={Heart}
          tagAnimation="slide-up"
          features={[
            { title: "Julia M.", description: "Elegant daily wearer.", imageSrc: "http://img.b2bpic.net/free-photo/fashion-portrait-brunette-woman-black-dress_613910-7042.jpg" },
            { title: "Sophie L.", description: "Evening signature style.", imageSrc: "http://img.b2bpic.net/free-photo/young-sexy-blond-woman-model-evening-dress-posing-blue-sky_158538-8290.jpg" },
            { title: "Marcus D.", description: "Bold presence redefined.", imageSrc: "http://img.b2bpic.net/free-photo/bearded-black-man-suit-holds-backpack_613910-15955.jpg" }
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardEleven
          title="The Aurum Difference"
          description="Measuring the impact of sensory beauty on our global community."
          tag="Performance"
          tagIcon={TrendingUp}
          tagAnimation="slide-up"
          metrics={[
            { id: "1", value: "98%", title: "Longevity Satisfaction", description: "Performance that endures for over 12 hours.", imageSrc: "http://img.b2bpic.net/free-photo/closeup-cool-pink-water-splash-background_181624-18467.jpg" },
            { id: "2", value: "95%", title: "Sustainable Origin", description: "Ethically sourced botanicals in every batch.", imageSrc: "http://img.b2bpic.net/free-photo/elevated-view-rosemary-pot-with-two-olives-bottle-sunlight_23-2147853786.jpg" }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="blog" data-section="blog">
        <BlogCardOne
          title="Olfactory Notes"
          description="Insights from our master nose and the story behind each ingredient."
          tag="Editorial"
          tagIcon={BookOpen}
          tagAnimation="slide-up"
          blogs={[
            { id: "1", category: "Heritage", title: "Rose Absolute: The Heart of Aura", excerpt: "An investigation into our signature floral scent profile.", imageSrc: "http://img.b2bpic.net/free-photo/close-up-rose_23-2148804833.jpg", authorName: "Claire V.", authorAvatar: "http://img.b2bpic.net/free-photo/beautiful-sexy-stylish-woman-yellow-stylish-dress-wearing-denim-jacket-trendy-outfit-spring-summer-fashion-trend-sunny-blue-sunglasses-street-fashion-hipster-style-fashionable-accessories_285396-4699.jpg", date: "May 2026" },
            { id: "2", category: "Technique", title: "The Science of Sillage", excerpt: "Understanding what makes a fragrance trail truly memorable.", imageSrc: "http://img.b2bpic.net/free-photo/green-abstract-background_23-2151820770.jpg", authorName: "Dr. Aris", authorAvatar: "http://img.b2bpic.net/free-photo/doctor-analyzing-with-microscope_23-2148168406.jpg", date: "Apr 2026" },
            { id: "3", category: "Community", title: "Scent & Memory", excerpt: "How personal history shapes our fragrance preferences.", imageSrc: "http://img.b2bpic.net/free-photo/christmas-tree-from-different-branches_23-2147963442.jpg", authorName: "J. L. Saint", authorAvatar: "http://img.b2bpic.net/free-photo/young-pretty-girl-is-making-skeches-her-new-project_613910-12976.jpg", date: "Mar 2026" }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitMedia
          title="Your Questions, Answered"
          description="Concise information regarding our shipping, returns, and scent formulations."
          tag="Help Center"
          tagIcon={HelpCircle}
          tagAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/perfume-bottle_1203-7605.jpg"
          faqs={[
            { id: "1", title: "Are samples available?", content: "Yes, we offer a discovery set to try all five signatures." },
            { id: "2", title: "How do I layer?", content: "Mix and match our base notes to create your unique essence." },
            { id: "3", title: "Vegan friendly?", content: "100% of our ingredients are plant-based and cruelty-free." }
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
          faqsAnimation="slide-up"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Direct Access"
          description="Connect with our fragrance consultants for personalized scent recommendations."
          inputs={[
            { name: "name", type: "text", placeholder: "Full Name", required: true },
            { name: "email", type: "email", placeholder: "Email Address", required: true }
          ]}
          textarea={{ name: "message", placeholder: "Ask us about your preferences..." }}
          useInvertedBackground={false}
          imageSrc="http://img.b2bpic.net/free-photo/owner-getting-ready-reopening_23-2149142195.jpg"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="AURUM"
          columns={[
            { items: [{ label: "Collection", href: "#products" }, { label: "Philosophy", href: "#ingredients" }] },
            { items: [{ label: "Contact", href: "#contact" }, { label: "Journal", href: "#blog" }] },
            { items: [{ label: "Shipping", href: "#" }, { label: "Returns", href: "#" }] },
            { items: [{ label: "Terms", href: "#" }, { label: "Privacy", href: "#" }] }
          ]}
        />
      </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Toaster } from "@/components/ui/sonner";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  Award,
  CheckCircle,
  ChevronDown,
  ChevronRight,
  Factory,
  Loader2,
  LogIn,
  LogOut,
  Mail,
  MapPin,
  Menu,
  Package,
  Phone,
  Shield,
  Truck,
  Users,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useRef, useState } from "react";
import { toast } from "sonner";
import { Product } from "./backend";
import { useActor } from "./hooks/useActor";
import { useInternetIdentity } from "./hooks/useInternetIdentity";

// ── Product Data ────────────────────────────────────────────────────────────

const PRODUCT_DISPLAY_NAMES: Record<Product, string> = {
  [Product.helmet]: "Helmet",
  [Product.seat]: "Seat",
  [Product.bubbleBag]: "Bubble Bag",
  [Product.epBox]: "EP Box",
  [Product.evaBox]: "Eva Box",
  [Product.evaPad]: "Eva Pad",
  [Product.epeFoamBag]: "EPE Foam Bag",
  [Product.puFoamProtector]: "PU Foam Protector",
  [Product.eptSealer]: "EPT Sealer",
};

interface ProductCard {
  key: Product;
  name: string;
  description: string;
  image: string;
  sku?: string;
  category: string;
  categoryColor: string;
}

const PRODUCTS: ProductCard[] = [
  {
    key: Product.epeFoamBag,
    name: "EPE Foam Bag 18×25",
    sku: "EI0805WHI008",
    description:
      "Premium white EPE foam bags for lightweight protective packaging",
    image: "/assets/generated/epe-foam-bag.dim_400x300.jpg",
    category: "EPE Foam",
    categoryColor: "text-sky-400 border-sky-400/30 bg-sky-400/10",
  },
  {
    key: Product.seat,
    name: "Seat",
    description:
      "Molded EPE foam seat pads for industrial and vehicle applications",
    image: "/assets/generated/foam-seat.dim_400x300.jpg",
    category: "EPE Foam",
    categoryColor: "text-sky-400 border-sky-400/30 bg-sky-400/10",
  },
  {
    key: Product.helmet,
    name: "Helmet",
    description: "EPE foam helmet liners providing superior impact protection",
    image: "/assets/generated/helmet-foam.dim_400x300.jpg",
    category: "EPE Foam",
    categoryColor: "text-sky-400 border-sky-400/30 bg-sky-400/10",
  },
  {
    key: Product.puFoamProtector,
    name: "PU Foam Protector",
    description: "High-density polyurethane foam protectors for fragile goods",
    image: "/assets/generated/pu-foam-protector.dim_400x300.jpg",
    category: "PU Foam",
    categoryColor: "text-amber-400 border-amber-400/30 bg-amber-400/10",
  },
  {
    key: Product.eptSealer,
    name: "EPT Sealer",
    description: "Foam edge sealers for secure and reliable packaging closure",
    image: "/assets/generated/ept-sealer.dim_400x300.jpg",
    category: "EPT",
    categoryColor: "text-orange-400 border-orange-400/30 bg-orange-400/10",
  },
  {
    key: Product.epeFoamBag,
    name: "EPE Foam Bag",
    description:
      "General-purpose expandable polyethylene foam bags for various packaging needs",
    image: "/assets/generated/epe-foam-bag.dim_400x300.jpg",
    category: "EPE Foam",
    categoryColor: "text-sky-400 border-sky-400/30 bg-sky-400/10",
  },
  {
    key: Product.bubbleBag,
    name: "Bubble Bag",
    description:
      "Air-cushioned bubble bags for delicate item protection during transit",
    image: "/assets/generated/bubble-bag.dim_400x300.jpg",
    category: "Bubble",
    categoryColor: "text-violet-400 border-violet-400/30 bg-violet-400/10",
  },
  {
    key: Product.epBox,
    name: "EP Box",
    description:
      "Rigid expanded polyethylene foam boxes for heavy-duty protection",
    image: "/assets/generated/ep-box.dim_400x300.jpg",
    category: "EP",
    categoryColor: "text-emerald-400 border-emerald-400/30 bg-emerald-400/10",
  },
  {
    key: Product.evaPad,
    name: "Eva Pad",
    description:
      "Dense EVA foam pads for floor protection and anti-slip applications",
    image: "/assets/generated/eva-pad.dim_400x300.jpg",
    category: "EVA",
    categoryColor: "text-rose-400 border-rose-400/30 bg-rose-400/10",
  },
  {
    key: Product.evaBox,
    name: "Eva Box",
    description:
      "Custom EVA foam boxes with precision-cut inserts for sensitive components",
    image: "/assets/generated/eva-box.dim_400x300.jpg",
    category: "EVA",
    categoryColor: "text-rose-400 border-rose-400/30 bg-rose-400/10",
  },
];

// ── Navbar ──────────────────────────────────────────────────────────────────

interface NavbarProps {
  onScrollTo: (section: string) => void;
}

function Navbar({ onScrollTo }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { label: "Home", id: "home" },
    { label: "Products", id: "products" },
    { label: "About Us", id: "about" },
    { label: "Contact", id: "quote" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="bg-background/90 backdrop-blur-xl border-b border-white/[0.06]">
        <div className="container mx-auto flex items-center justify-between h-[68px] px-4 md:px-8">
          {/* Logo */}
          <button
            type="button"
            onClick={() => onScrollTo("home")}
            className="flex items-center gap-3 group"
            data-ocid="nav.home.link"
          >
            <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center shadow-glow-amber transition-all duration-300 group-hover:shadow-[0_0_24px_oklch(0.76_0.19_52/0.6)]">
              <Factory className="w-5 h-5 text-accent-foreground" />
            </div>
            <span className="font-display font-bold text-[1.35rem] tracking-tight leading-none">
              <span className="text-foreground">Parul</span>
              <span className="gradient-text ml-1">Plast</span>
            </span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-0.5">
            {links.map((link) => (
              <button
                type="button"
                key={link.id}
                onClick={() => onScrollTo(link.id)}
                className="nav-link-underline relative px-4 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200"
                data-ocid={`nav.${link.label.toLowerCase().replace(/\s+/g, "_")}.link`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Button
              onClick={() => onScrollTo("quote")}
              className="bg-accent text-accent-foreground font-bold hover:bg-accent/90 shadow-glow-amber px-5 h-10 text-sm transition-all duration-300 hover:shadow-[0_0_30px_oklch(0.76_0.19_52/0.6)]"
              data-ocid="nav.get_quote.button"
            >
              Get Quote
              <ChevronRight className="ml-1.5 w-4 h-4" />
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            className="md:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            data-ocid="nav.menu.toggle"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Amber accent line below navbar */}
      <div className="h-[1px] bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-background/95 backdrop-blur-xl border-b border-white/[0.06]"
          >
            <div className="container px-4 py-4 flex flex-col gap-1">
              {links.map((link) => (
                <button
                  type="button"
                  key={link.id}
                  onClick={() => {
                    onScrollTo(link.id);
                    setMobileOpen(false);
                  }}
                  className="text-left px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary rounded-lg transition-colors"
                  data-ocid={`nav.mobile.${link.label.toLowerCase().replace(/\s+/g, "_")}.link`}
                >
                  {link.label}
                </button>
              ))}
              <Button
                onClick={() => {
                  onScrollTo("quote");
                  setMobileOpen(false);
                }}
                className="mt-2 bg-accent text-accent-foreground font-bold hover:bg-accent/90"
                data-ocid="nav.mobile.get_quote.button"
              >
                Get Quote
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ── Hero Section ─────────────────────────────────────────────────────────────

interface HeroProps {
  onScrollTo: (section: string) => void;
}

function HeroSection({ onScrollTo }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-[96vh] flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background factory image */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-factory.dim_1200x500.jpg')",
        }}
      />

      {/* Layered overlays for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/70 to-background/97" />

      {/* Industrial stripe texture */}
      <div className="absolute inset-0 industrial-stripe" />

      {/* Ambient hero glow */}
      <div className="absolute inset-0 hero-bg-glow" />

      {/* Side ambient glow — left amber */}
      <div
        className="absolute bottom-0 left-0 w-[700px] h-[400px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at bottom left, oklch(0.76 0.19 52 / 0.10) 0%, transparent 70%)",
        }}
      />

      {/* Decorative "PP" monogram — very faint background element */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <span
          className="font-fraunces font-black italic text-foreground/[0.025] leading-none"
          style={{
            fontSize: "clamp(12rem, 40vw, 36rem)",
            letterSpacing: "-0.06em",
          }}
        >
          PP
        </span>
      </div>

      {/* Amber accent line at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />

      <div className="relative z-10 container mx-auto px-4 md:px-8 text-center flex-1 flex flex-col items-center justify-center pt-28 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-5xl"
        >
          {/* Overline badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2.5 mb-8 bg-accent/[0.08] border border-accent/20 rounded-full px-5 py-2"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <span className="text-accent text-[11px] font-bold tracking-[0.18em] uppercase">
              Industrial Packaging Solutions
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-accent/50" />
          </motion.div>

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-black text-foreground leading-[0.95] mb-7 text-balance"
            style={{
              fontSize: "clamp(2.8rem, 8vw, 6.5rem)",
              letterSpacing: "-0.035em",
            }}
          >
            Quality Plastic Solutions
            <br />
            <span className="font-fraunces italic gradient-text">
              for Every Industry
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 text-balance leading-relaxed"
          >
            Manufacturing excellence in EPE Foam, EVA, PU Foam &amp; more.
            Trusted by industries across the nation for precision, durability,
            and on-time delivery.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              onClick={() => onScrollTo("products")}
              size="lg"
              className="bg-accent text-accent-foreground font-bold hover:bg-accent/90 shadow-glow-amber text-base px-9 h-14 rounded-xl transition-all duration-300 hover:shadow-[0_0_40px_oklch(0.76_0.19_52/0.6)]"
              data-ocid="hero.primary_button"
            >
              <Package className="mr-2 w-5 h-5" />
              Explore Products
            </Button>
            <Button
              onClick={() => onScrollTo("quote")}
              size="lg"
              variant="outline"
              className="border-white/[0.15] text-foreground font-bold hover:bg-white/[0.05] hover:border-accent/60 text-base px-9 h-14 rounded-xl bg-white/[0.04] backdrop-blur-sm transition-all duration-300"
              data-ocid="hero.secondary_button"
            >
              Request a Quote
              <ChevronRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Trust credential ribbon — premium glass morphism */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.6, ease: "easeOut" }}
        className="relative z-10 w-full bg-white/[0.04] backdrop-blur-md border-t border-white/[0.07]"
      >
        <div className="container mx-auto px-4 md:px-8 py-4">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 md:gap-x-10">
            {[
              {
                icon: <Shield className="w-4 h-4" />,
                label: "ISO-Grade Quality",
              },
              { icon: <Package className="w-4 h-4" />, label: "10+ Products" },
              {
                icon: <Truck className="w-4 h-4" />,
                label: "Pan-India Dispatch",
              },
              {
                icon: <Award className="w-4 h-4" />,
                label: "4+ Years Excellence",
              },
            ].map((item, i) => (
              <div
                key={item.label}
                className="flex items-center gap-2 text-muted-foreground"
              >
                {i > 0 && (
                  <div className="hidden md:block w-px h-4 bg-border mr-4" />
                )}
                <span className="text-accent/80">{item.icon}</span>
                <span className="text-xs font-semibold tracking-wide">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        className="absolute bottom-24 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-muted-foreground/60"
      >
        <span className="text-[10px] tracking-[0.2em] uppercase font-medium">
          Scroll
        </span>
        <ChevronDown className="w-4 h-4 animate-bounce-subtle" />
      </motion.div>
    </section>
  );
}

// ── Products Section ──────────────────────────────────────────────────────────

interface ProductsSectionProps {
  onScrollToQuote: (product: Product) => void;
}

function ProductsSection({ onScrollToQuote }: ProductsSectionProps) {
  const containerVariants = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.07 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 28 },
    show: { opacity: 1, y: 0, transition: { duration: 0.48 } },
  };

  return (
    <section id="products" className="py-28 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="section-overline">What We Make</span>
          <h2 className="section-title">Our Products</h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto text-base leading-relaxed">
            A comprehensive range of foam and plastic protective packaging
            solutions crafted with precision and care.
          </p>
        </motion.div>

        {/* Stats counter bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap items-center justify-center gap-0 mb-14 bg-card/50 border border-border rounded-2xl overflow-hidden backdrop-blur-sm"
        >
          {[
            { num: "10+", label: "Products" },
            { num: "5", label: "Categories" },
            { num: "4+", label: "Years Active" },
            { num: "Pan-India", label: "Delivery" },
          ].map((stat, i) => (
            <div
              key={stat.label}
              className="flex-1 min-w-[120px] flex flex-col items-center py-5 px-6 relative"
            >
              {i > 0 && (
                <div className="absolute left-0 top-1/4 bottom-1/4 w-px bg-border" />
              )}
              <span className="font-display font-black text-accent text-2xl md:text-3xl leading-none mb-1">
                {stat.num}
              </span>
              <span className="text-xs font-medium text-muted-foreground tracking-wider uppercase">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Product grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          {PRODUCTS.map((product, idx) => (
            <motion.div
              key={`${product.key}-${idx}`}
              variants={cardVariants}
              data-ocid={`products.item.${idx + 1}`}
              className="card-shine group relative bg-card border border-border rounded-xl overflow-hidden flex flex-col
                         hover:border-accent/40 hover:shadow-industrial-deep
                         transition-all duration-350"
              style={{
                transition:
                  "transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease",
              }}
              whileHover={{ y: -6 }}
            >
              {/* Product number badge */}
              <div className="absolute top-3 left-3 z-10 w-7 h-7 rounded-full bg-background/80 backdrop-blur-sm border border-white/[0.08] flex items-center justify-center shadow-industrial">
                <span className="text-[10px] font-bold text-muted-foreground font-mono leading-none">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>

              {/* Category chip */}
              <div className="absolute top-3 right-3 z-10">
                <span className={`product-type-chip ${product.categoryColor}`}>
                  {product.category}
                </span>
              </div>

              {/* Image */}
              <div className="relative overflow-hidden aspect-[4/3]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-[1.08]"
                  loading="lazy"
                />
                {/* More dramatic dark-from-bottom overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent opacity-90 group-hover:opacity-95 transition-opacity duration-300" />
              </div>

              <div className="p-5 flex flex-col flex-1">
                <div className="mb-2">
                  <h3 className="font-display font-bold text-foreground text-[0.9375rem] leading-snug tracking-tight">
                    {product.name}
                  </h3>
                  {product.sku && (
                    <span className="text-[10px] font-mono text-accent/50 mt-0.5 block tracking-wider">
                      SKU: {product.sku}
                    </span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground mb-5 line-clamp-2 flex-1 leading-relaxed">
                  {product.description}
                </p>
                <Button
                  onClick={() => onScrollToQuote(product.key)}
                  variant="outline"
                  size="sm"
                  className="w-full border-border group-hover:border-accent/60 group-hover:text-accent group-hover:bg-accent/[0.06] transition-all duration-250 text-xs font-bold tracking-wide"
                  data-ocid={`products.item.${idx + 1}.button`}
                >
                  Request Quote
                  <ChevronRight className="ml-1 w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                </Button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ── About Section ─────────────────────────────────────────────────────────────

function AboutSection() {
  const features = [
    {
      icon: <Award className="w-5 h-5" />,
      title: "ISO-Grade Quality",
      desc: "Strict quality control at every stage of manufacturing",
    },
    {
      icon: <Shield className="w-5 h-5" />,
      title: "Durable Materials",
      desc: "Long-lasting products engineered for demanding applications",
    },
    {
      icon: <Wrench className="w-5 h-5" />,
      title: "Custom Solutions",
      desc: "Products tailored precisely to your specifications",
    },
    {
      icon: <Truck className="w-5 h-5" />,
      title: "Fast Delivery",
      desc: "On-time dispatch with reliable logistics support",
    },
  ];

  return (
    <section
      id="about"
      data-ocid="about.section"
      className="py-28 section-deep"
    >
      <div className="container mx-auto px-4 md:px-8">
        {/* Stats bar at top */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-stretch justify-center gap-0 mb-20 border border-border/60 rounded-2xl overflow-hidden bg-background/30"
        >
          {[
            { num: "2021", label: "Founded" },
            { num: "4+", label: "Years Active" },
            { num: "10+", label: "Products" },
            { num: "Pan-India", label: "Reach" },
          ].map((stat, i) => (
            <div
              key={stat.label}
              className="flex-1 min-w-[120px] flex flex-col items-center py-7 px-6 relative group"
            >
              {i > 0 && (
                <div className="absolute left-0 top-1/5 bottom-1/5 w-px bg-border" />
              )}
              <span className="font-fraunces font-black text-accent text-3xl md:text-4xl leading-none mb-1.5">
                {stat.num}
              </span>
              <span className="text-xs font-semibold text-muted-foreground tracking-[0.12em] uppercase">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Main two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-overline">Who We Are</span>
            <h2 className="section-title mb-8">About Parul Plast</h2>

            {/* Paragraphs with amber accent line */}
            <div className="space-y-5 text-muted-foreground leading-relaxed border-l-2 border-accent/30 pl-6">
              <p>
                Parul Plast was established in{" "}
                <strong className="text-foreground font-semibold">
                  April 2021
                </strong>{" "}
                and is proudly entering its{" "}
                <strong className="text-foreground font-semibold">
                  5th year of operations
                </strong>
                . Over these 4 years, we have built a strong reputation for
                precision manufacturing, consistent quality, and unwavering
                commitment to customer satisfaction.
              </p>
              <p>
                Our extensive product range — spanning EPE Foam, EVA, PU Foam,
                Bubble packaging and more — covers the complete spectrum of
                protective packaging needs for industries ranging from
                electronics to automotive, furniture, and logistics.
              </p>
              <p>
                Every product that leaves our facility undergoes rigorous
                quality checks, ensuring durability, dimensional accuracy, and
                material consistency that our clients depend upon. We believe
                quality is not just a standard — it&apos;s our identity.
              </p>
            </div>

            {/* Feature cards */}
            <div className="mt-10 grid grid-cols-2 gap-3.5">
              {features.map((f) => (
                <div
                  key={f.title}
                  className="flex gap-3 p-4 rounded-xl bg-background/80 border border-border hover:border-accent/40 hover:bg-background transition-all duration-200"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-accent-foreground shrink-0"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.76 0.19 52), oklch(0.60 0.14 50))",
                    }}
                  >
                    {f.icon}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-foreground font-display tracking-tight">
                      {f.title}
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                      {f.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Visual column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-industrial-deep">
              <img
                src="/assets/generated/hero-factory.dim_1200x500.jpg"
                alt="Parul Plast manufacturing facility"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-background/20 to-background/55" />

              {/* Dot grid overlay for texture */}
              <div className="absolute inset-0 dot-grid opacity-60" />
            </div>

            {/* Floating stat card — large and impactful */}
            <div className="absolute -bottom-7 -left-7 bg-accent text-accent-foreground rounded-2xl px-7 py-5 shadow-[0_8px_32px_oklch(0.76_0.19_52/0.5)]">
              <div
                className="font-fraunces font-black leading-none mb-1"
                style={{ fontSize: "3rem" }}
              >
                4+
              </div>
              <div className="text-sm font-bold opacity-80 tracking-wide">
                Years of Excellence
              </div>
              <div className="text-xs opacity-60 mt-0.5">Est. April 2021</div>
            </div>

            {/* Quality badge */}
            <div className="absolute -top-5 -right-5 bg-background border border-border rounded-xl px-4 py-3 shadow-industrial-deep flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-accent/15 flex items-center justify-center">
                <CheckCircle className="w-4 h-4 text-accent" />
              </div>
              <div>
                <div className="text-xs font-bold text-foreground">
                  Quality Assured
                </div>
                <div className="text-[10px] text-muted-foreground">
                  Every Product
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ── Quote Form ────────────────────────────────────────────────────────────────

interface QuoteFormProps {
  selectedProduct: Product | null;
  onProductChange: (p: Product) => void;
}

interface FormState {
  name: string;
  companyName: string;
  email: string;
  phone: string;
  product: Product | "";
  quantity: string;
  message: string;
}

function QuoteForm({ selectedProduct, onProductChange }: QuoteFormProps) {
  const { actor } = useActor();

  const [form, setForm] = useState<FormState>({
    name: "",
    companyName: "",
    email: "",
    phone: "",
    product: selectedProduct ?? "",
    quantity: "",
    message: "",
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormState, string>>
  >({});

  // Sync selectedProduct from parent
  const prevSelected = useRef(selectedProduct);
  if (prevSelected.current !== selectedProduct) {
    prevSelected.current = selectedProduct;
    if (selectedProduct) {
      setForm((f) => ({ ...f, product: selectedProduct }));
    }
  }

  const mutation = useMutation({
    mutationFn: async (data: FormState) => {
      if (!actor) throw new Error("Not connected to backend");
      return actor.submitQuoteRequest(
        data.name,
        data.companyName,
        data.email,
        data.phone,
        data.product as Product,
        BigInt(data.quantity),
        data.message,
      );
    },
    onSuccess: () => {
      toast.success(
        "Quote request submitted! We'll get back to you within 24 hours.",
      );
      setForm({
        name: "",
        companyName: "",
        email: "",
        phone: "",
        product: "",
        quantity: "",
        message: "",
      });
    },
    onError: (err) => {
      toast.error("Failed to submit. Please try again.");
      console.error(err);
    },
  });

  const validate = (): boolean => {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Enter a valid email";
    if (!form.phone.trim()) e.phone = "Phone is required";
    if (!form.product) e.product = "Please select a product";
    if (!form.quantity || Number(form.quantity) < 1)
      e.quantity = "Valid quantity required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    mutation.mutate(form);
  };

  const field = (key: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((er) => ({ ...er, [key]: undefined }));
  };

  return (
    <section id="quote" className="py-28 section-conversion">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-overline">Get Started</span>
          <h2 className="section-title">Request a Quote</h2>
          <p className="text-muted-foreground mt-4 max-w-lg mx-auto text-base leading-relaxed">
            Fill in the details below and our team will get back to you within
            24 hours.
          </p>
        </motion.div>

        {/* Two-column layout: info panel + form */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-8 items-start">
          {/* Left: why quote panel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="lg:sticky lg:top-24 space-y-5"
          >
            <div className="bg-card/50 backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6">
              <h3 className="font-display font-bold text-foreground text-base mb-5 tracking-tight">
                Why get a quote?
              </h3>
              <ul className="space-y-4">
                {[
                  {
                    icon: (
                      <CheckCircle className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    ),
                    text: "Custom sizing & material specifications",
                  },
                  {
                    icon: (
                      <CheckCircle className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    ),
                    text: "Bulk pricing for large orders",
                  },
                  {
                    icon: (
                      <CheckCircle className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    ),
                    text: "Free samples available on request",
                  },
                  {
                    icon: (
                      <CheckCircle className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    ),
                    text: "Response within 24 hours, guaranteed",
                  },
                ].map((item) => (
                  <li key={item.text} className="flex items-start gap-3">
                    {item.icon}
                    <span className="text-sm text-muted-foreground leading-snug">
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-accent/[0.08] border border-accent/20 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center">
                  <Zap className="w-3.5 h-3.5 text-accent" />
                </div>
                <div className="text-xs font-bold text-accent uppercase tracking-widest">
                  Our Promise
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Every quote is reviewed by our production team to ensure
                accurate pricing and feasibility before we respond.
              </p>
            </div>
          </motion.div>

          {/* Right: form card — glass morphism */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="bg-card/50 backdrop-blur-xl border border-white/[0.08] rounded-2xl p-8 shadow-industrial-deep"
          >
            <AnimatePresence mode="wait">
              {mutation.isSuccess ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  data-ocid="quote.success_state"
                  className="text-center py-14"
                >
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.76 0.19 52 / 0.2), oklch(0.60 0.14 50 / 0.1))",
                      border: "1px solid oklch(0.76 0.19 52 / 0.3)",
                    }}
                  >
                    <CheckCircle className="w-9 h-9 text-accent" />
                  </div>
                  <h3 className="text-2xl font-black text-foreground font-display mb-2 tracking-tight">
                    Request Submitted!
                  </h3>
                  <p className="text-muted-foreground mb-7 text-sm">
                    Our team will contact you within 24 hours.
                  </p>
                  <Button
                    onClick={() => mutation.reset()}
                    variant="outline"
                    className="border-border hover:border-accent hover:text-accent font-semibold"
                  >
                    Submit Another Request
                  </Button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div className="space-y-2">
                      <Label
                        htmlFor="q-name"
                        className="text-sm font-semibold text-foreground"
                      >
                        Name <span className="text-accent">*</span>
                      </Label>
                      <Input
                        id="q-name"
                        value={form.name}
                        onChange={(e) => field("name", e.target.value)}
                        placeholder="Your full name"
                        className="bg-background/70 border-border focus:border-accent focus:ring-accent/20 h-11 rounded-lg transition-all"
                        data-ocid="quote.name.input"
                      />
                      {errors.name && (
                        <p className="text-xs text-destructive">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Company */}
                    <div className="space-y-2">
                      <Label
                        htmlFor="q-company"
                        className="text-sm font-semibold text-foreground"
                      >
                        Company Name
                      </Label>
                      <Input
                        id="q-company"
                        value={form.companyName}
                        onChange={(e) => field("companyName", e.target.value)}
                        placeholder="Your company"
                        className="bg-background/70 border-border focus:border-accent focus:ring-accent/20 h-11 rounded-lg transition-all"
                        data-ocid="quote.company.input"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <Label
                        htmlFor="q-email"
                        className="text-sm font-semibold text-foreground"
                      >
                        Email <span className="text-accent">*</span>
                      </Label>
                      <Input
                        id="q-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => field("email", e.target.value)}
                        placeholder="you@company.com"
                        className="bg-background/70 border-border focus:border-accent focus:ring-accent/20 h-11 rounded-lg transition-all"
                        data-ocid="quote.email.input"
                      />
                      {errors.email && (
                        <p className="text-xs text-destructive">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Phone */}
                    <div className="space-y-2">
                      <Label
                        htmlFor="q-phone"
                        className="text-sm font-semibold text-foreground"
                      >
                        Phone <span className="text-accent">*</span>
                      </Label>
                      <Input
                        id="q-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => field("phone", e.target.value)}
                        placeholder="+91 98765 43210"
                        className="bg-background/70 border-border focus:border-accent focus:ring-accent/20 h-11 rounded-lg transition-all"
                        data-ocid="quote.phone.input"
                      />
                      {errors.phone && (
                        <p className="text-xs text-destructive">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Product */}
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-foreground">
                        Product <span className="text-accent">*</span>
                      </Label>
                      <Select
                        value={form.product}
                        onValueChange={(v) => {
                          field("product", v);
                          onProductChange(v as Product);
                        }}
                        data-ocid="quote.product.select"
                      >
                        <SelectTrigger
                          className="bg-background/70 border-border h-11 rounded-lg"
                          data-ocid="quote.product.select"
                        >
                          <SelectValue placeholder="Select a product" />
                        </SelectTrigger>
                        <SelectContent className="bg-card border-border">
                          {Object.entries(PRODUCT_DISPLAY_NAMES).map(
                            ([key, name]) => (
                              <SelectItem key={key} value={key}>
                                {name}
                              </SelectItem>
                            ),
                          )}
                        </SelectContent>
                      </Select>
                      {errors.product && (
                        <p className="text-xs text-destructive">
                          {errors.product}
                        </p>
                      )}
                    </div>

                    {/* Quantity */}
                    <div className="space-y-2">
                      <Label
                        htmlFor="q-qty"
                        className="text-sm font-semibold text-foreground"
                      >
                        Quantity <span className="text-accent">*</span>
                      </Label>
                      <Input
                        id="q-qty"
                        type="number"
                        min="1"
                        value={form.quantity}
                        onChange={(e) => field("quantity", e.target.value)}
                        placeholder="e.g. 500"
                        className="bg-background/70 border-border focus:border-accent focus:ring-accent/20 h-11 rounded-lg transition-all"
                        data-ocid="quote.quantity.input"
                      />
                      {errors.quantity && (
                        <p className="text-xs text-destructive">
                          {errors.quantity}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <Label
                      htmlFor="q-msg"
                      className="text-sm font-semibold text-foreground"
                    >
                      Message / Requirements
                    </Label>
                    <Textarea
                      id="q-msg"
                      value={form.message}
                      onChange={(e) => field("message", e.target.value)}
                      placeholder="Describe your specific requirements, dimensions, or any other details..."
                      rows={4}
                      className="bg-background/70 border-border focus:border-accent focus:ring-accent/20 rounded-lg resize-none transition-all"
                      data-ocid="quote.message.textarea"
                    />
                  </div>

                  {/* Error state */}
                  {mutation.isError && (
                    <div
                      data-ocid="quote.error_state"
                      className="text-sm text-destructive bg-destructive/10 border border-destructive/30 rounded-lg px-4 py-3"
                    >
                      Submission failed. Please check your details and try
                      again.
                    </div>
                  )}

                  <Button
                    type="submit"
                    disabled={mutation.isPending}
                    className="w-full bg-accent text-accent-foreground font-black text-base h-14 rounded-xl hover:bg-accent/90 shadow-glow-amber transition-all duration-300 hover:shadow-[0_0_40px_oklch(0.76_0.19_52/0.6)] tracking-wide"
                    data-ocid="quote.submit_button"
                  >
                    {mutation.isPending ? (
                      <>
                        <Loader2
                          className="mr-2 w-5 h-5 animate-spin"
                          data-ocid="quote.loading_state"
                        />
                        Submitting...
                      </>
                    ) : (
                      <>
                        Submit Request
                        <ChevronRight className="ml-2 w-5 h-5" />
                      </>
                    )}
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ── Admin Panel ───────────────────────────────────────────────────────────────

function AdminPanel() {
  const { actor, isFetching } = useActor();
  const { identity, login, clear, isLoggingIn, isInitializing } =
    useInternetIdentity();

  const isAdminQuery = useQuery({
    queryKey: ["isAdmin", identity?.getPrincipal().toString()],
    queryFn: async () => {
      if (!actor || !identity) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !!identity && !isFetching,
  });

  const quotesQuery = useQuery({
    queryKey: ["quotes", identity?.getPrincipal().toString()],
    queryFn: async () => {
      if (!actor || !isAdminQuery.data) return [];
      return actor.getAllQuoteRequests();
    },
    enabled: !!actor && isAdminQuery.data === true && !isFetching,
  });

  if (!identity) {
    return (
      <section className="py-16 bg-card border-t border-border">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <div className="max-w-sm mx-auto">
            <div className="w-12 h-12 bg-accent/15 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-lg font-bold text-foreground font-display mb-2">
              Admin Access
            </h3>
            <p className="text-sm text-muted-foreground mb-5">
              Log in to access the admin panel and view quote requests.
            </p>
            <Button
              onClick={login}
              disabled={isLoggingIn || isInitializing}
              className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
              data-ocid="admin.login.button"
            >
              {isLoggingIn ? (
                <Loader2 className="mr-2 w-4 h-4 animate-spin" />
              ) : (
                <LogIn className="mr-2 w-4 h-4" />
              )}
              Log In
            </Button>
          </div>
        </div>
      </section>
    );
  }

  if (!isAdminQuery.data) {
    return (
      <section className="py-10 bg-card border-t border-border">
        <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
          <p className="text-sm text-muted-foreground">
            Logged in as:{" "}
            <span className="font-mono text-xs text-foreground">
              {identity.getPrincipal().toString().substring(0, 20)}...
            </span>
          </p>
          <Button
            onClick={clear}
            variant="outline"
            size="sm"
            className="border-border hover:border-destructive hover:text-destructive"
            data-ocid="admin.logout.button"
          >
            <LogOut className="mr-2 w-4 h-4" />
            Log Out
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-card border-t border-border">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold font-display text-foreground tracking-tight">
              Admin Panel
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Quote requests from customers
            </p>
          </div>
          <Button
            onClick={clear}
            variant="outline"
            size="sm"
            className="border-border hover:border-destructive hover:text-destructive"
            data-ocid="admin.logout.button"
          >
            <LogOut className="mr-2 w-4 h-4" />
            Log Out
          </Button>
        </div>

        {quotesQuery.isLoading ? (
          <div className="flex items-center justify-center py-12 text-muted-foreground">
            <Loader2 className="w-6 h-6 animate-spin mr-2" />
            Loading quotes...
          </div>
        ) : quotesQuery.data && quotesQuery.data.length > 0 ? (
          <div className="rounded-xl border border-border overflow-hidden">
            <Table data-ocid="admin.table">
              <TableHeader>
                <TableRow className="bg-background/50 hover:bg-background/70">
                  <TableHead className="text-muted-foreground text-xs font-bold uppercase tracking-wider">
                    ID
                  </TableHead>
                  <TableHead className="text-muted-foreground text-xs font-bold uppercase tracking-wider">
                    Name
                  </TableHead>
                  <TableHead className="text-muted-foreground text-xs font-bold uppercase tracking-wider">
                    Company
                  </TableHead>
                  <TableHead className="text-muted-foreground text-xs font-bold uppercase tracking-wider">
                    Email
                  </TableHead>
                  <TableHead className="text-muted-foreground text-xs font-bold uppercase tracking-wider">
                    Phone
                  </TableHead>
                  <TableHead className="text-muted-foreground text-xs font-bold uppercase tracking-wider">
                    Product
                  </TableHead>
                  <TableHead className="text-muted-foreground text-xs font-bold uppercase tracking-wider">
                    Qty
                  </TableHead>
                  <TableHead className="text-muted-foreground text-xs font-bold uppercase tracking-wider">
                    Message
                  </TableHead>
                  <TableHead className="text-muted-foreground text-xs font-bold uppercase tracking-wider">
                    Date
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {quotesQuery.data.map((q, idx) => (
                  <TableRow
                    key={String(q.id)}
                    className="border-border hover:bg-background/30"
                    data-ocid={`admin.row.${idx + 1}`}
                  >
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      #{String(q.id)}
                    </TableCell>
                    <TableCell className="font-semibold text-foreground text-sm">
                      {q.name}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {q.companyName || "—"}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {q.email}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {q.phone}
                    </TableCell>
                    <TableCell>
                      <Badge className="bg-accent/15 text-accent border-accent/30 text-xs font-semibold">
                        {PRODUCT_DISPLAY_NAMES[q.product]}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {String(q.quantity)}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground max-w-[200px] truncate">
                      {q.message || "—"}
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground whitespace-nowrap">
                      {new Date(
                        Number(q.timestamp) / 1_000_000,
                      ).toLocaleDateString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        ) : (
          <div
            className="text-center py-12 text-muted-foreground border border-border rounded-xl"
            data-ocid="admin.empty_state"
          >
            No quote requests yet.
          </div>
        )}
      </div>
    </section>
  );
}

// ── Footer ────────────────────────────────────────────────────────────────────

interface FooterProps {
  onScrollTo: (id: string) => void;
}

function Footer({ onScrollTo }: FooterProps) {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  const links = [
    { label: "Home", id: "home" },
    { label: "Products", id: "products" },
    { label: "About Us", id: "about" },
    { label: "Get Quote", id: "quote" },
  ];

  return (
    <footer className="relative bg-card border-t border-border overflow-hidden">
      {/* Decorative large wordmark in background */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <span
          className="font-fraunces font-black italic text-foreground/[0.025] leading-none whitespace-nowrap"
          style={{
            fontSize: "clamp(5rem, 18vw, 14rem)",
            letterSpacing: "-0.04em",
          }}
        >
          Parul Plast
        </span>
      </div>

      {/* Top amber glow line */}
      <div className="h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

      <div className="relative container mx-auto px-4 md:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center shadow-glow-amber">
                <Factory className="w-5 h-5 text-accent-foreground" />
              </div>
              <span className="font-display font-bold text-[1.25rem] tracking-tight">
                <span className="text-foreground">Parul</span>
                <span className="gradient-text ml-1">Plast</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-[240px]">
              Quality Plastic Solutions — manufacturing excellence in foam and
              plastic protective packaging since 2021.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 bg-accent/[0.08] border border-accent/20 rounded-full px-3.5 py-1.5">
              <Award className="w-3.5 h-3.5 text-accent" />
              <span className="text-[11px] font-bold text-accent tracking-wide">
                Est. April 2021
              </span>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-xs font-bold text-foreground uppercase tracking-[0.18em] mb-5">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {links.map((link, idx) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onScrollTo(link.id)}
                    className="text-sm text-muted-foreground hover:text-accent transition-colors duration-200 flex items-center gap-2 group"
                    data-ocid={`footer.link.${idx + 1}`}
                  >
                    <ChevronRight className="w-3 h-3 text-accent/40 group-hover:text-accent transition-colors" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-bold text-foreground uppercase tracking-[0.18em] mb-5">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm text-muted-foreground group">
                <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-colors">
                  <Phone className="w-3.5 h-3.5 text-accent" />
                </div>
                <div className="space-y-0.5">
                  <a
                    href="tel:8826631724"
                    className="hover:text-accent transition-colors block text-sm"
                    data-ocid="footer.phone1.link"
                  >
                    8826631724
                  </a>
                  <a
                    href="tel:7528886783"
                    className="hover:text-accent transition-colors block text-sm"
                    data-ocid="footer.phone2.link"
                  >
                    7528886783
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground group">
                <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-colors">
                  <Mail className="w-3.5 h-3.5 text-accent" />
                </div>
                <a
                  href="mailto:parulplast@gmail.com"
                  className="hover:text-accent transition-colors text-sm"
                  data-ocid="footer.email.link"
                >
                  parulplast@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-accent" />
                </div>
                <span className="leading-relaxed text-sm">
                  Village Jahajgarh, Post Office Daultabad,
                  <br />
                  Gurugram – 122006
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent mb-6" />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <span>© {year} Parul Plast. All rights reserved.</span>
          <a
            href={caffeineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors"
          >
            Built with ♥ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}

// ── App ───────────────────────────────────────────────────────────────────────

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const sectionRefs: Record<string, React.RefObject<HTMLElement | null>> = {
    home: useRef<HTMLElement>(null),
    products: useRef<HTMLElement>(null),
    about: useRef<HTMLElement>(null),
    quote: useRef<HTMLElement>(null),
  };

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleProductQuote = useCallback(
    (product: Product) => {
      setSelectedProduct(product);
      setTimeout(() => scrollTo("quote"), 50);
    },
    [scrollTo],
  );

  // Suppress unused sectionRefs warning — refs are used via getElementById
  void sectionRefs;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster
        theme="dark"
        toastOptions={{
          classNames: {
            toast: "bg-card border-border text-foreground",
          },
        }}
      />

      <Navbar onScrollTo={scrollTo} />

      <main>
        <HeroSection onScrollTo={scrollTo} />
        <ProductsSection onScrollToQuote={handleProductQuote} />
        <AboutSection />
        <QuoteForm
          selectedProduct={selectedProduct}
          onProductChange={setSelectedProduct}
        />
      </main>

      <AdminPanel />

      <Footer onScrollTo={scrollTo} />
    </div>
  );
}

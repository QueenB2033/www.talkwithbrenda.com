import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Heart, Brain, Zap, Waves, Activity } from "lucide-react";
import heroImg from "@/assets/hero-wellness.jpg";
import servicesImg from "@/assets/services-bg.jpg";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EmailCapture from "@/components/EmailCapture";
import Testimonials from "@/components/Testimonials";
import BookingCTA from "@/components/BookingCTA";

const services = [
  { icon: Heart, title: "Life Coaching", desc: "Step into your highest self with clarity and conviction." },
  { icon: Zap, title: "Massage Therapy", desc: "Release deep tension and restore harmony to the body." },
  { icon: Sparkles, title: "Sound Bath Healing", desc: "Activate inner calm through therapeutic frequencies." },
  { icon: Brain, title: "Healing Hypnosis", desc: "Reprogram limiting beliefs at the subconscious level." },
  { icon: Waves, title: "Access Bars", desc: "Clear electromagnetic charge holding old patterns." },
  { icon: Activity, title: "Spinal Flow", desc: "Activate the body's natural healing intelligence." },
];

const Index = () => (
  <div className="min-h-screen bg-background">
    <Navbar />

    {/* Hero */}
    <section className="relative min-h-screen flex items-end pb-20 md:items-center md:pb-0">
      <div className="absolute inset-0">
        <img src={heroImg} alt="Brenda Herrera — transformational coaching" className="w-full h-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-foreground/80 via-foreground/50 to-foreground/10" />
      </div>
      <div className="container mx-auto px-4 relative z-10 py-32">
        <div className="max-w-2xl">
          <p className="font-body text-xs tracking-[0.4em] uppercase text-primary/80 mb-6 animate-fade-in">
            Self Love Personal Development Coaching
          </p>
          <h1
            className="font-heading text-5xl md:text-7xl font-bold text-primary-foreground leading-[1.1] mb-8 animate-fade-in"
            style={{ animationDelay: "0.15s" }}
          >
            Empower.{" "}
            <span className="italic text-primary">Transform.</span>
            <br />
            Thrive.
          </h1>
          <p
            className="text-primary-foreground/60 font-body text-lg md:text-xl leading-relaxed mb-10 max-w-lg animate-fade-in"
            style={{ animationDelay: "0.3s" }}
          >
            Deep healing and lasting transformation through powerful mind-body strategies. Your journey to balance, clarity, and self-love starts here.
          </p>
          <div
            className="flex flex-col sm:flex-row gap-4 animate-fade-in"
            style={{ animationDelay: "0.45s" }}
          >
            <Link
              to="/contact"
              className="group px-10 py-4 gold-gradient text-primary-foreground rounded-full font-body font-bold tracking-wide hover:opacity-90 transition-all inline-flex items-center gap-3"
            >
              Book Free Consultation
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
            <Link
              to="/services"
              className="px-10 py-4 border border-primary-foreground/20 text-primary-foreground/80 rounded-full font-body tracking-wide hover:bg-primary-foreground/5 transition-all duration-300 text-center"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </div>
    </section>

    {/* Philosophy strip */}
    <section className="py-6 bg-foreground">
      <div className="container mx-auto px-4">
        <p className="text-center text-primary-foreground/30 font-body text-xs tracking-[0.4em] uppercase">
          Coaching &nbsp;·&nbsp; Massage &nbsp;·&nbsp; Sound Healing &nbsp;·&nbsp; Hypnosis &nbsp;·&nbsp; Access Bars &nbsp;·&nbsp; Spinal Flow
        </p>
      </div>
    </section>

    {/* About */}
    <section className="section-padding bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center max-w-6xl mx-auto">
          <div>
            <p className="text-primary font-body text-xs tracking-[0.3em] uppercase mb-4">About Brenda</p>
            <h2 className="font-heading text-3xl md:text-5xl font-semibold text-foreground leading-tight mb-8 text-balance">
              Real transformation starts from within.
            </h2>
            <p className="text-muted-foreground font-body leading-[1.9] mb-5">
              I'm Brenda Herrera — a healer, coach, and guide for anyone ready to reclaim their power. With 20+ years of experience in therapeutic healing, I combine advanced training in coaching, clinical hypnosis, and integrative bodywork.
            </p>
            <p className="text-muted-foreground font-body leading-[1.9] mb-10">
              From sound healing to spinal flow technique, every modality I practice serves one purpose: helping you break free from what's holding you back and step into the life you were meant to live.
            </p>
            <div className="flex gap-12">
              {[
                { num: "20+", label: "Years of Experience" },
                { num: "500+", label: "Lives Transformed" },
                { num: "6", label: "Healing Modalities" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-heading text-3xl md:text-4xl font-bold gold-text">{stat.num}</p>
                  <p className="text-xs text-muted-foreground font-body mt-1 tracking-wide">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img
              src={servicesImg}
              alt="Healing session"
              className="rounded-2xl w-full premium-shadow"
              loading="lazy"
              width={1920}
              height={800}
            />
            <div className="absolute -bottom-6 -left-6 bg-background rounded-xl p-6 premium-shadow premium-border">
              <p className="font-heading text-lg font-semibold text-foreground">E = mc²</p>
              <p className="text-xs text-muted-foreground font-body mt-1">Empowerment = mindfulness × coaching² × change</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Services Preview */}
    <section className="section-padding bg-secondary/40">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-primary font-body text-xs tracking-[0.3em] uppercase mb-4">What We Offer</p>
          <h2 className="font-heading text-3xl md:text-5xl font-semibold text-foreground text-balance">
            Mind. Body. Spirit.
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {services.map((s, i) => (
            <div
              key={i}
              className="group bg-background rounded-2xl p-8 premium-border hover:premium-shadow transition-all duration-500"
            >
              <div className="w-11 h-11 rounded-full gold-gradient flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <s.icon size={20} className="text-primary-foreground" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-foreground mb-2">{s.title}</h3>
              <p className="text-muted-foreground font-body text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link
            to="/services"
            className="group text-primary font-body font-bold tracking-wide hover:underline inline-flex items-center gap-2 text-sm"
          >
            View All Services & Pricing
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>
      </div>
    </section>

    <Testimonials />
    <EmailCapture />
    <BookingCTA />
    <Footer />
  </div>
);

export default Index;

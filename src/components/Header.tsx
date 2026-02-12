import { useState } from "react";
import { Phone, MapPin, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.webp";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: "Ana Sayfa", href: "#home" },
    { label: "Hakkımızda", href: "#about" },
    { label: "Özelliklerimiz", href: "#features" },
    { label: "Galeri", href: "#gallery" },
    { label: "İletişim", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md shadow-soft">
      {/* Top bar */}
      <div className="bg-primary text-primary-foreground py-2">
        <div className="container-custom flex flex-wrap justify-center md:justify-between items-center gap-2 text-sm">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            <span>Adil, Afacan Sok. NO:11, 34935 Sultanbeyli/İstanbul</span>
          </div>
          <a 
            href="tel:+905323493974" 
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            onClick={() => gtag_report_conversion('tel:+905323493974')}
          >
            <Phone className="h-4 w-4" />
            <span>0532 349 39 74</span>
          </a>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="container-custom py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3">
            <img src={logo} alt="Alaçatı Anaokulu Logo" className="w-14 h-14 object-contain" />
            <div className="hidden sm:block">
              <h1 className="font-bold text-lg text-foreground leading-tight">
                Alaçatı Anaokulu
              </h1>
              <p className="text-xs text-muted-foreground">Özel Sultanbeyli</p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-foreground/80 hover:text-primary font-medium transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button 
              asChild
              className="gradient-hero text-primary-foreground font-semibold rounded-full px-6 shadow-soft hover:shadow-hover transition-all"
            >
              <a href="#contact">Kayıt Ol</a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-border pt-4 animate-fade-in">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-foreground/80 hover:text-primary font-medium transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <Button 
                asChild
                className="gradient-hero text-primary-foreground font-semibold rounded-full mt-2"
              >
                <a href="#contact" onClick={() => setIsMenuOpen(false)}>Kayıt Ol</a>
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;

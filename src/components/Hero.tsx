import { Play, MapPin, Phone, Shield, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import playground1 from "@/assets/playground-1.jpg";

const Hero = () => {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <section id="home" className="relative min-h-screen pt-32 pb-16 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-cream to-background -z-10" />
      <div className="absolute top-40 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-secondary/10 rounded-full blur-3xl -z-10" />

      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-peach rounded-full px-4 py-2 text-sm font-medium text-primary">
              <Shield className="h-4 w-4" />
              <span>Güvenli & Modern Eğitim</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-foreground">
              Geleceği Sevgi ve Güvenle İnşa Ediyoruz
            </h1>

            <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
              Özel Sultanbeyli Alaçatı Anaokulu olarak, çocuklarınızın güvenli, hijyenik 
              ve ilham verici bir ortamda potansiyellerini keşfetmelerine rehberlik ediyoruz.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button 
                asChild
                size="lg"
                className="gradient-hero text-primary-foreground font-bold rounded-full px-10 py-6 text-lg shadow-soft hover:shadow-hover transition-all animate-pulse hover:animate-none"
              >
                <a 
                  href="tel:+905323493974"
                  onClick={() => gtag_report_conversion('tel:+905323493974')}
                >
                  <Phone className="h-5 w-5 mr-2" />
                  Kampanyalı Fiyatı Öğren
                </a>
              </Button>
              
              <Button 
                variant="outline"
                size="lg"
                className="rounded-full px-8 border-2 border-primary/20 hover:border-primary hover:bg-primary/5 transition-all"
                onClick={() => setShowVideo(true)}
              >
                <Play className="h-5 w-5 mr-2 text-primary" />
                Okulu Tanı
              </Button>
            </div>

            {/* Quick info */}
            <div className="flex flex-wrap gap-6 pt-4">
              <a 
                href="https://maps.google.com/?q=Adil,+Afacan+Sok.+NO:11,+34935+Sultanbeyli/İstanbul"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center">
                  <MapPin className="h-5 w-5 text-secondary" />
                </div>
                <span>Sultanbeyli, İstanbul</span>
              </a>
              
              <a 
                href="tel:+905323493974"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                onClick={() => gtag_report_conversion('tel:+905323493974')}
              >
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                  <Phone className="h-5 w-5 text-accent" />
                </div>
                <span>0532 349 39 74</span>
              </a>
            </div>
          </div>

          {/* Image & Video */}
          <div className="relative animate-slide-in-right" style={{ animationDelay: "0.2s" }}>
            <div className="relative rounded-3xl overflow-hidden shadow-card">
              <img 
                src={playground1} 
                alt="Alaçatı Anaokulu bahçe ve oyun alanı" 
                className="w-full h-[500px] object-cover"
              />
              
              {/* Floating cards */}
              <div className="absolute top-6 left-6 bg-card/90 backdrop-blur-sm rounded-2xl p-4 shadow-card animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center">
                    <Heart className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <p className="font-bold text-foreground">7/24</p>
                    <p className="text-xs text-muted-foreground">Kamera Güvenlik</p>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-6 right-6 bg-card/90 backdrop-blur-sm rounded-2xl p-4 shadow-card animate-float" style={{ animationDelay: "1s" }}>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-bold text-foreground">Depreme</p>
                    <p className="text-xs text-muted-foreground">Dayanıklı Bina</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-yellow rounded-full opacity-60 -z-10" />
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-sky rounded-full opacity-60 -z-10" />
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {showVideo && (
        <div 
          className="fixed inset-0 z-50 bg-foreground/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowVideo(false)}
        >
          <div 
            className="relative bg-card rounded-2xl overflow-hidden max-w-4xl w-full animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-foreground/80 rounded-full flex items-center justify-center text-card hover:bg-foreground transition-colors"
              onClick={() => setShowVideo(false)}
            >
              ✕
            </button>
            <video 
              controls 
              autoPlay 
              className="w-full aspect-video"
              src="/videos/school-tour.mp4"
            >
              Tarayıcınız video oynatmayı desteklemiyor.
            </video>
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;

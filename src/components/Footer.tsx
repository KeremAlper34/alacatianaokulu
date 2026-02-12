import { MapPin, Phone, Heart } from "lucide-react";
import logo from "@/assets/logo.webp";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container-custom">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Alaçatı Anaokulu Logo" className="w-14 h-14 object-contain bg-background rounded-full p-1" />
              <div>
                <h3 className="font-bold text-lg">Alaçatı Anaokulu</h3>
                <p className="text-sm opacity-70">Özel Sultanbeyli</p>
              </div>
            </div>
            <p className="text-sm opacity-70 leading-relaxed">
              Geleceği sevgi ve güvenle inşa ediyoruz. Çocuklarınız için en güvenli ve en kaliteli eğitim ortamı.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Hızlı Bağlantılar</h4>
            <ul className="space-y-2 text-sm opacity-70">
              <li><a href="#home" className="hover:opacity-100 transition-opacity">Ana Sayfa</a></li>
              <li><a href="#about" className="hover:opacity-100 transition-opacity">Hakkımızda</a></li>
              <li><a href="#features" className="hover:opacity-100 transition-opacity">Özelliklerimiz</a></li>
              <li><a href="#gallery" className="hover:opacity-100 transition-opacity">Galeri</a></li>
              <li><a href="#contact" className="hover:opacity-100 transition-opacity">İletişim</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4">İletişim</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3 opacity-70">
                <MapPin className="h-5 w-5 flex-shrink-0 mt-0.5" />
                <span>Adil, Afacan Sok. NO:11, 34935 Sultanbeyli/İstanbul</span>
              </li>
              <li>
                <a 
                  href="tel:+905323493974" 
                  className="flex items-center gap-3 opacity-70 hover:opacity-100 transition-opacity"
                  onClick={() => gtag_report_conversion('tel:+905323493974')}
                >
                  <Phone className="h-5 w-5" />
                  <span>0532 349 39 74</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-background/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm opacity-70">
          <p>© 2025 Özel Sultanbeyli Alaçatı Anaokulu. Tüm hakları saklıdır.</p>
          <p className="flex items-center gap-1">
            Sevgiyle yapıldı <Heart className="h-4 w-4 text-coral fill-coral" />
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

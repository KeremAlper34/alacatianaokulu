import { useState } from "react";
import { MapPin, Phone, Clock, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const contactInfo = [
  {
    icon: MapPin,
    title: "Adres",
    content: "Adil, Afacan Sok. NO:11, 34935 Sultanbeyli/İstanbul",
    link: "https://maps.google.com/?q=Adil,+Afacan+Sok.+NO:11,+34935+Sultanbeyli/İstanbul",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Phone,
    title: "Telefon",
    content: "0532 349 39 74",
    link: "tel:+905323493974",
    color: "bg-secondary/10 text-secondary",
  },
  {
    icon: Clock,
    title: "Çalışma Saatleri",
    content: "Pazartesi - Cuma: 07:30 - 18:30",
    link: null,
    color: "bg-accent/10 text-accent",
  },
  {
    icon: Mail,
    title: "WhatsApp",
    content: "Bize WhatsApp'tan ulaşın",
    link: "https://wa.me/905323493974",
    color: "bg-green/10 text-green",
  },
];

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    parentName: "",
    phone: "",
    childName: "",
    birthDate: "",
    message: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.parentName || !formData.phone || !formData.childName) {
      toast({
        title: "Eksik Bilgi",
        description: "Lütfen zorunlu alanları doldurun.",
        variant: "destructive",
      });
      return;
    }

    const message = `🏫 *Alaçatı Anaokulu Kayıt Talebi*

👤 *Veli Bilgileri:*
Ad Soyad: ${formData.parentName}
Telefon: ${formData.phone}

👶 *Çocuk Bilgileri:*
Ad: ${formData.childName}
${formData.birthDate ? `Doğum Tarihi: ${formData.birthDate}` : ""}

${formData.message ? `📝 *Mesaj:*\n${formData.message}` : ""}`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/905323493974?text=${encodedMessage}`;
    
    window.open(whatsappUrl, "_blank");
    
    toast({
      title: "Yönlendiriliyorsunuz",
      description: "WhatsApp açılıyor...",
    });
  };

  return (
    <section id="contact" className="section-padding">
      <div className="container-custom">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block bg-primary/10 text-primary font-semibold px-4 py-2 rounded-full text-sm mb-4">
            İletişim
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Bizimle İletişime Geçin
          </h2>
          <p className="text-muted-foreground">
            Sorularınız için bize ulaşın, okulumuz hakkında daha fazla bilgi alın.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact Info & Map */}
          <div className="space-y-6">
            {/* Contact cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              {contactInfo.map((item) => (
                <a
                  key={item.title}
                  href={item.link || undefined}
                  target={item.link?.startsWith("http") ? "_blank" : undefined}
                  rel={item.link?.startsWith("http") ? "noopener noreferrer" : undefined}
                  className={`bg-card rounded-2xl p-5 shadow-soft hover:shadow-hover transition-all ${
                    item.link ? "cursor-pointer hover:-translate-y-1" : ""
                  }`}
                  onClick={() => {
                    if (item.link?.startsWith("tel:")) {
                      gtag_report_conversion(item.link);
                    }
                  }}
                >
                  <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center mb-3`}>
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-bold text-foreground mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.content}</p>
                </a>
              ))}
            </div>

            {/* Map */}
            <div className="bg-card rounded-2xl overflow-hidden shadow-card">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3013.1234567890123!2d29.2611!3d40.9631!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cac9876543210%3A0x1234567890abcdef!2sAdil%2C%20Afacan%20Sk.%20No%3A11%2C%2034935%20Sultanbeyli%2F%C4%B0stanbul!5e0!3m2!1str!2str!4v1234567890123!5m2!1str!2str"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Alaçatı Anaokulu Konum"
                className="grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-card rounded-2xl p-8 shadow-card">
            <h3 className="text-xl font-bold text-foreground mb-6">Kayıt Formu</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Veli Adı Soyadı *
                  </label>
                  <input
                    type="text"
                    name="parentName"
                    value={formData.parentName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                    placeholder="Adınız Soyadınız"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Telefon *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                    placeholder="05XX XXX XX XX"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Çocuğun Adı *
                  </label>
                  <input
                    type="text"
                    name="childName"
                    value={formData.childName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                    placeholder="Çocuğunuzun adı"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Doğum Tarihi
                  </label>
                  <input
                    type="date"
                    name="birthDate"
                    value={formData.birthDate}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Mesajınız
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none resize-none"
                  placeholder="Sormak istediğiniz sorular..."
                />
              </div>

              <Button 
                type="submit"
                size="lg"
                className="w-full gradient-hero text-primary-foreground font-semibold rounded-xl shadow-soft hover:shadow-hover transition-all"
              >
                Kayıt Talebinde Bulun
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                Butona tıkladığınızda WhatsApp üzerinden bilgileriniz bize iletilecektir.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

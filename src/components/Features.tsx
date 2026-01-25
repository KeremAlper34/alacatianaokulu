import { Shield, Heart, Utensils, BookOpen, Camera, Building2 } from "lucide-react";

const features = [
  {
    icon: Building2,
    title: "Depreme Dayanıklı Bina",
    description: "Müstakil ve modern binamız, güncel standartlara uygun depreme dayanıklı yapıdadır.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Camera,
    title: "7/24 Kamera Sistemi",
    description: "Tüm alanlar kesintisiz kamera sistemi ile izlenmekte, güvenliğiniz önceliğimizdir.",
    color: "bg-secondary/10 text-secondary",
  },
  {
    icon: BookOpen,
    title: "Çocuk Merkezli Eğitim",
    description: "Her çocuğun bireysel gelişim hızını esas alan, keşfetmeye teşvik eden eğitim modeli.",
    color: "bg-accent/10 text-accent",
  },
  {
    icon: Utensils,
    title: "Sağlıklı Organik Mutfak",
    description: "Kendi mutfağımızda, uzmanlarca belirlenen dengeli ve organik menülerle taze yemekler.",
    color: "bg-coral/10 text-coral",
  },
  {
    icon: Heart,
    title: "Hijyen Standartları",
    description: "Yüksek hijyen standartları titizlikle uygulanır ve düzenli dezenfeksiyon yapılır.",
    color: "bg-green/10 text-green",
  },
  {
    icon: Shield,
    title: "Geniş Güvenli Bahçe",
    description: "Özgürce hareket edebilecekleri geniş bahçe ve tam donanımlı atölyeler sunuyoruz.",
    color: "bg-yellow/10 text-yellow",
  },
];

const Features = () => {
  return (
    <section id="features" className="section-padding bg-card">
      <div className="container-custom">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block bg-primary/10 text-primary font-semibold px-4 py-2 rounded-full text-sm mb-4">
            Neden Biz?
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Alaçatı Anaokulu <span className="text-gradient">Farkı</span>
          </h2>
          <p className="text-muted-foreground">
            Çocuklarınızın güvenli ve mutlu bir ortamda, kendi potansiyellerini keşfetmelerini sağlıyoruz.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group bg-background rounded-2xl p-6 shadow-soft hover:shadow-hover transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-14 h-14 rounded-2xl ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <feature.icon className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;

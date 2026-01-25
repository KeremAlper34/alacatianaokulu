import { CheckCircle, Star } from "lucide-react";
import classroom1 from "@/assets/classroom-1.jpg";
import classroom3 from "@/assets/classroom-3.jpg";

const highlights = [
  "Müstakil ve modern bina",
  "Depreme dayanıklı yapı",
  "Uzman eğitimci kadrosu",
  "Tam donanımlı atölyeler",
  "Geniş ve güvenli bahçe",
  "7/24 kamera sistemi",
];

const About = () => {
  return (
    <section id="about" className="section-padding">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Images */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img
                  src={classroom1}
                  alt="Alaçatı Anaokulu sınıf ortamı"
                  className="rounded-2xl shadow-card w-full h-64 object-cover"
                />
                <div className="bg-primary rounded-2xl p-6 text-primary-foreground">
                  <div className="flex items-center gap-2 mb-2">
                    <Star className="h-5 w-5 fill-current" />
                    <Star className="h-5 w-5 fill-current" />
                    <Star className="h-5 w-5 fill-current" />
                    <Star className="h-5 w-5 fill-current" />
                    <Star className="h-5 w-5 fill-current" />
                  </div>
                  <p className="font-semibold">Velilerimiz tarafından en çok tercih edilen anaokulu</p>
                </div>
              </div>
              <div className="pt-8">
                <img
                  src={classroom3}
                  alt="Alaçatı Anaokulu modern sınıf"
                  className="rounded-2xl shadow-card w-full h-80 object-cover"
                />
              </div>
            </div>

            {/* Decorative */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-secondary/20 rounded-full -z-10" />
          </div>

          {/* Content */}
          <div className="space-y-6">
            <span className="inline-block bg-secondary/10 text-secondary font-semibold px-4 py-2 rounded-full text-sm">
              Hakkımızda
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Geleceği <span className="text-gradient">Sevgi ve Güvenle</span> İnşa Ediyoruz
            </h2>

            <p className="text-muted-foreground leading-relaxed">
              Özel Sultanbeyli Alaçatı Anaokulu olarak, okul öncesi eğitimin bir çocuğun 
              hayatındaki en kritik dönem olduğunun bilinciyle yola çıktık. Temel misyonumuz; 
              çocuklarımızın güvenli, hijyenik ve ilham verici bir ortamda, kendi potansiyellerini 
              en üst seviyede keşfetmelerine rehberlik etmektir.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              Eğitim yaklaşımımızın merkezine her bir çocuğumuzun bireysel yeteneklerini ve 
              merak duygusunu koyuyoruz. Yüksek güvenlik standartlarımızla, ailelerimizin 
              huzurla emanet edebileceği bir "ikinci yuva" olmayı sürdürüyoruz.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-3 pt-4">
              {highlights.map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-secondary flex-shrink-0" />
                  <span className="text-sm font-medium text-foreground">{item}</span>
                </div>
              ))}
            </div>

            {/* Vision */}
            <div className="bg-muted rounded-2xl p-6 mt-6">
              <h3 className="font-bold text-foreground mb-2">Vizyonumuz</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Uzman kadromuzla birlikte; özgüveni yüksek, sorumluluk sahibi, çevresine 
                duyarlı ve öğrenmeyi seven nesiller yetiştirmek en büyük motivasyon kaynağımızdır.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

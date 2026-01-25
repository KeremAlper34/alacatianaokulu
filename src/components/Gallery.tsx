import { useState } from "react";
import { X } from "lucide-react";
import classroom1 from "@/assets/classroom-1.jpg";
import classroom2 from "@/assets/classroom-2.jpg";
import classroom3 from "@/assets/classroom-3.jpg";
import playground1 from "@/assets/playground-1.jpg";
import playground2 from "@/assets/playground-2.jpg";
import stairs from "@/assets/stairs.jpg";

const images = [
  { src: playground1, alt: "Oyun parkı ve bahçe alanı", category: "Bahçe" },
  { src: classroom1, alt: "Modern sınıf ortamı", category: "Sınıf" },
  { src: classroom3, alt: "Renkli sınıf tasarımı", category: "Sınıf" },
  { src: playground2, alt: "Geniş oyun alanı", category: "Bahçe" },
  { src: classroom2, alt: "Aktivite köşesi", category: "Sınıf" },
  { src: stairs, alt: "Güvenlik donanımları", category: "Güvenlik" },
];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="section-padding bg-muted">
      <div className="container-custom">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block bg-accent/10 text-accent font-semibold px-4 py-2 rounded-full text-sm mb-4">
            Galeri
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Okulumuzdan <span className="text-gradient">Kareler</span>
          </h2>
          <p className="text-muted-foreground">
            Modern sınıflarımız, geniş bahçemiz ve güvenli ortamımızı keşfedin.
          </p>
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((image, index) => (
            <div
              key={index}
              className={`relative group cursor-pointer overflow-hidden rounded-2xl ${
                index === 0 ? "md:col-span-2 md:row-span-2" : ""
              }`}
              onClick={() => setSelectedImage(image.src)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className={`w-full object-cover transition-transform duration-500 group-hover:scale-110 ${
                  index === 0 ? "h-64 md:h-full" : "h-48 md:h-64"
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="inline-block bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full mb-2">
                  {image.category}
                </span>
                <p className="text-card text-sm font-medium">{image.alt}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Video section */}
        <div className="mt-12 text-center">
          <div className="bg-card rounded-2xl p-8 shadow-card max-w-2xl mx-auto">
            <h3 className="text-xl font-bold text-foreground mb-4">Okul Tanıtım Videosu</h3>
            <video 
              controls 
              className="w-full rounded-xl"
              poster={playground1}
            >
              <source src="/videos/school-tour.mp4" type="video/mp4" />
              Tarayıcınız video oynatmayı desteklemiyor.
            </video>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 bg-foreground/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="absolute top-6 right-6 w-12 h-12 bg-card rounded-full flex items-center justify-center hover:bg-card/80 transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="h-6 w-6 text-foreground" />
          </button>
          <img 
            src={selectedImage} 
            alt="Galeri görseli" 
            className="max-w-full max-h-[85vh] rounded-2xl object-contain animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
};

export default Gallery;

import { useState } from "react";
import { SectionDivider } from "./SectionDivider";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const images = [
    "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/irRIPLCsfElfITNti12E/media/674d23a3feef640dc6b6db0f.png",
    "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/irRIPLCsfElfITNti12E/media/674d23a312775b7846db8d4f.png",
    "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/irRIPLCsfElfITNti12E/media/674d23a3395665d792c9fed4.png",
    "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/irRIPLCsfElfITNti12E/media/673e349a354617c0d07ed33f.png",
    "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/irRIPLCsfElfITNti12E/media/673e349a3a4da5df420581b8.png",
    "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/irRIPLCsfElfITNti12E/media/673e349a486b91186349b880.png",
    "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/irRIPLCsfElfITNti12E/media/66e5c6ee495871e249d39fbe.png",
    "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/irRIPLCsfElfITNti12E/media/66e5c6ee76bc366824c0ae8b.png",
    "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/irRIPLCsfElfITNti12E/media/66e5c6ee6f784dada4ea2891.png",
    "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/irRIPLCsfElfITNti12E/media/66e5c6ee9127bc32959220b2.png",
    "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/irRIPLCsfElfITNti12E/media/66e5c6eed4ebe709e2e2479e.png",
    "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/irRIPLCsfElfITNti12E/media/66e5c6eec3cfd44dc71c807d.png",
    "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/irRIPLCsfElfITNti12E/media/66e5c6ee9127bcf2349220b4.png",
    "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/irRIPLCsfElfITNti12E/media/66e5c6ee9127bc64139220b3.png",
    "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/irRIPLCsfElfITNti12E/media/66e5c6ee76bc369df8c0ae8a.png",
  ];

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % images.length);
    }
  };

  const previousImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage - 1 + images.length) % images.length);
    }
  };

  return (
    <section id="gallery" className="py-16 md:py-24 lg:py-32 bg-accent/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionDivider text="GALLERY" className="mb-12 md:mb-16" />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 justify-items-center">
          {images.map((image, index) => (
            <div
              key={index}
              className="relative aspect-square overflow-hidden rounded-md cursor-pointer group hover-elevate active-elevate-2 transition-all"
              onClick={() => setSelectedImage(index)}
              data-testid={`image-gallery-${index}`}
            >
              <img
                src={image}
                alt={`Gallery image ${index + 1}`}
                className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-background/0 group-hover:bg-background/20 transition-colors" />
            </div>
          ))}
        </div>
      </div>

      {selectedImage !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-sm">
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 text-foreground hover:text-primary"
            onClick={() => setSelectedImage(null)}
            data-testid="button-close-lightbox"
          >
            <X className="w-8 h-8" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="absolute left-4 text-foreground hover:text-primary"
            onClick={previousImage}
            data-testid="button-previous-image"
          >
            <ChevronLeft className="w-8 h-8" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 text-foreground hover:text-primary"
            onClick={nextImage}
            data-testid="button-next-image"
          >
            <ChevronRight className="w-8 h-8" />
          </Button>

          <div className="max-w-5xl max-h-[90vh] p-4">
            <img
              src={images[selectedImage]}
              alt={`Gallery image ${selectedImage + 1}`}
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
              data-testid="image-lightbox-current"
            />
          </div>
        </div>
      )}
    </section>
  );
}

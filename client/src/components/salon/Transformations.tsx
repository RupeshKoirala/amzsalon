import { useState } from "react";
import { SectionDivider } from "./SectionDivider";
import { Card, CardContent } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { useQuery } from "@tanstack/react-query";
import type { Transformation } from "@shared/schema";
import transformationBannerImage from "@assets/generated_images/Dramatic_hair_transformation_da789185.png";

interface BeforeAfterSliderProps {
  transformation: Transformation;
}

function BeforeAfterSlider({ transformation }: BeforeAfterSliderProps) {
  const [sliderValue, setSliderValue] = useState([50]);

  return (
    <Card
      className="border-card-border overflow-hidden hover-elevate active-elevate-2 transition-all"
      data-testid={`card-transformation-${transformation.id}`}
    >
      <CardContent className="p-0">
        <div className="relative aspect-[4/3] overflow-hidden">
          {/* After Image (full width) */}
          <img
            src={transformation.afterPhotoUrl}
            alt={`${transformation.title} - After`}
            className="absolute inset-0 w-full h-full object-cover"
          />
          
          {/* Before Image (clipped by slider) */}
          <div
            className="absolute inset-0 overflow-hidden transition-all"
            style={{ clipPath: `inset(0 ${100 - sliderValue[0]}% 0 0)` }}
          >
            <img
              src={transformation.beforePhotoUrl}
              alt={`${transformation.title} - Before`}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          {/* Slider Handle Line */}
          <div
            className="absolute top-0 bottom-0 w-1 bg-white shadow-lg pointer-events-none z-10"
            style={{ left: `${sliderValue[0]}%` }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-xl flex items-center justify-center pointer-events-none">
              <div className="flex gap-1">
                <div className="w-0.5 h-4 bg-foreground/50" />
                <div className="w-0.5 h-4 bg-foreground/50" />
              </div>
            </div>
          </div>

          {/* Labels */}
          <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold">
            BEFORE
          </div>
          <div className="absolute top-4 right-4 bg-primary/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-primary-foreground">
            AFTER
          </div>
        </div>

        {/* Interactive Slider */}
        <div className="px-6 py-2 bg-accent/30">
          <Slider
            value={sliderValue}
            onValueChange={setSliderValue}
            max={100}
            step={1}
            className="cursor-ew-resize"
            data-testid={`slider-transformation-${transformation.id}`}
          />
        </div>

        {/* Transformation Details */}
        <div className="p-6">
          <h3 className="font-serif text-xl font-bold text-foreground mb-2">
            {transformation.title}
          </h3>
          {transformation.description && (
            <p className="text-sm text-foreground/80 leading-relaxed">
              {transformation.description}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export function Transformations() {
  const { data: transformations, isLoading } = useQuery<Transformation[]>({
    queryKey: ["/api/transformations"],
  });

  if (isLoading) {
    return (
      <section id="transformations" className="py-16 md:py-24 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionDivider text="TRANSFORMATIONS" className="mb-12 md:mb-16" />
          <div className="text-center text-muted-foreground">Loading transformations...</div>
        </div>
      </section>
    );
  }

  if (!transformations || transformations.length === 0) {
    return null;
  }

  return (
    <section id="transformations" className="py-16 md:py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionDivider text="TRANSFORMATIONS" className="mb-12 md:mb-16" />
        
        {/* Featured Transformation Banner */}
        <div className="mb-12 rounded-2xl overflow-hidden shadow-2xl">
          <img 
            src={transformationBannerImage} 
            alt="Dramatic hair transformation results" 
            className="w-full h-64 md:h-80 object-cover"
          />
        </div>
        
        <p className="text-center text-lg text-foreground/80 mb-12 max-w-3xl mx-auto">
          See the amazing results our talented stylists create. Drag the slider to reveal the transformation!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {transformations.map((transformation) => (
            <BeforeAfterSlider
              key={transformation.id}
              transformation={transformation}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

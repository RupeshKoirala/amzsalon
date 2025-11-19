import { SectionDivider } from "./SectionDivider";
import { Card, CardContent } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import type { Transformation } from "@shared/schema";
import transformationBannerImage from "@assets/generated_images/Dramatic_hair_transformation_da789185.png";

interface BeforeAfterSliderProps {
  transformation: Transformation;
}

function BeforeAfterSlider({ transformation }: BeforeAfterSliderProps) {
  return (
    <Card
      className="border-card-border hover-elevate active-elevate-2 transition-all"
      data-testid={`card-transformation-${transformation.id}`}
    >
      <CardContent className="p-6 text-center">
        <h3 className="font-serif text-xl font-bold text-foreground mb-2">
          {transformation.title}
        </h3>
        {transformation.description && (
          <p className="text-sm text-foreground/80 leading-relaxed">
            {transformation.description}
          </p>
        )}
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
            className="w-full h-64 md:h-80 object-cover object-center"
          />
        </div>
        
        <p className="text-center text-lg text-foreground/80 mb-12 max-w-3xl mx-auto">
          See the amazing results our talented stylists create every day!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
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

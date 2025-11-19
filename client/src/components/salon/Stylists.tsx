import { SectionDivider } from "./SectionDivider";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Scissors, Award } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Stylist } from "@shared/schema";

export function Stylists() {
  const { data: stylists, isLoading } = useQuery<Stylist[]>({
    queryKey: ["/api/stylists"],
  });

  if (isLoading) {
    return (
      <section id="stylists" className="py-16 md:py-24 lg:py-32 bg-accent/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionDivider text="OUR STYLISTS" className="mb-12 md:mb-16" />
          <div className="text-center text-muted-foreground">Loading stylists...</div>
        </div>
      </section>
    );
  }

  if (!stylists || stylists.length === 0) {
    return null;
  }

  return (
    <section id="stylists" className="py-16 md:py-24 lg:py-32 bg-accent/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionDivider text="OUR STYLISTS" className="mb-12 md:mb-16" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
          {stylists.map((stylist) => (
            <Card
              key={stylist.id}
              className="border-card-border hover-elevate active-elevate-2 transition-all overflow-hidden"
              data-testid={`card-stylist-${stylist.id}`}
            >
              <CardContent className="p-0">
                <div className="relative h-64 bg-accent/20 overflow-hidden">
                  <Avatar className="w-full h-full rounded-none">
                    <AvatarImage
                      src={stylist.photoUrl}
                      alt={stylist.name}
                      className="object-cover object-center"
                    />
                    <AvatarFallback className="rounded-none text-4xl font-serif">
                      {stylist.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background/95 to-transparent p-6">
                    <h3 className="font-serif text-2xl font-bold text-foreground">
                      {stylist.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-2 text-sm text-primary">
                      <Award className="w-4 h-4" />
                      <span>{stylist.yearsExperience} years experience</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    {stylist.bio}
                  </p>

                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Scissors className="w-4 h-4 text-primary" />
                      <span className="text-sm font-semibold text-foreground">Specialties</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {stylist.specialties.split(',').map((specialty, index) => (
                        <Badge
                          key={index}
                          variant="secondary"
                          className="text-xs"
                          data-testid={`badge-specialty-${stylist.id}-${index}`}
                        >
                          {specialty.trim()}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

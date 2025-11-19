import { useState } from "react";
import { SectionDivider } from "./SectionDivider";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Star, Plus } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { ReviewForm } from "./ReviewForm";
import { useQuery } from "@tanstack/react-query";
import type { Review } from "@shared/schema";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import happyCustomerImage from "@assets/generated_images/Happy_salon_customer_e6ebf252.png";

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showForm, setShowForm] = useState(false);

  // Fetch reviews from database
  const { data: dbReviews, isLoading } = useQuery<Review[]>({
    queryKey: ["/api/reviews"],
  });

  // Default testimonials (will be used as fallback or seed data)
  const defaultTestimonials = [
    {
      name: "Shannon G.",
      role: "Customer",
      photoUrl: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/irRIPLCsfElfITNti12E/media/66e5d7c9c3cfd413fc1c891c.jpeg",
      rating: 5,
      comment: "My favorite place to get my eyebrows threaded. They come out perfect every single time. It's a little painful, but tolerable. She doesn't charge much, I think it's under $10.00. I was paying $15.00 some place else. She's very quick and friendly and always makes sure you're happy with the results. You can tell she's detailed in her work. Love this place to get my eyebrows done. It's the only place I go."
    },
    {
      name: "Jenny N B.",
      role: "Customer",
      photoUrl: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/irRIPLCsfElfITNti12E/media/66e5d7c9d4ebe74275e2524f.jpeg",
      rating: 5,
      comment: "AMZ Salon is situated in an unassuming strip mall between a Subway and a beauty supply store, but don't let this deter you. Mona is the best out there, and you get salon quality without salon prices. When she does my hair I feel like she pulls out every tool in her arsenal to make sure it's absolutely perfect."
    },
    {
      name: "Kelly M.",
      role: "Customer",
      photoUrl: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/irRIPLCsfElfITNti12E/media/66e5d7bf495871e292d3b03a.jpeg",
      rating: 5,
      comment: "This place was amazing. The people were so kind and they did an amazing job with my pixie cut for a very affordable price!"
    }
  ];

  // Combine database reviews with default testimonials
  const allReviews = [...(dbReviews || []).map(r => ({
    name: r.name,
    role: "Customer",
    photoUrl: r.photoUrl || "",
    rating: r.rating,
    comment: r.comment
  })), ...defaultTestimonials];

  const testimonials = allReviews.length > 0 ? allReviews : defaultTestimonials;

  const nextTestimonial = () => {
    setCurrentIndex((currentIndex + 1) % testimonials.length);
  };

  const previousTestimonial = () => {
    setCurrentIndex((currentIndex - 1 + testimonials.length) % testimonials.length);
  };

  if (isLoading) {
    return (
      <section id="testimonials" className="py-16 md:py-24 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionDivider text="OUR TESTIMONIALS" className="mb-12 md:mb-16" />
          <div className="text-center text-muted-foreground">Loading reviews...</div>
        </div>
      </section>
    );
  }

  return (
    <section id="testimonials" className="py-16 md:py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionDivider text="OUR TESTIMONIALS" className="mb-12 md:mb-16" />
        
        {/* Happy Customer Banner */}
        <div className="mb-12 rounded-2xl overflow-hidden shadow-2xl max-w-2xl mx-auto">
          <img 
            src={happyCustomerImage} 
            alt="Happy salon customer with beautiful hairstyle" 
            className="w-full h-80 md:h-96 object-cover object-center"
          />
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-items-center">
            {testimonials.slice(0, 3).map((testimonial, index) => (
              <Card
                key={index}
                className={`border-card-border hover-elevate active-elevate-2 transition-all duration-300 ${
                  index === currentIndex ? 'md:scale-105 shadow-xl' : 'md:scale-95 opacity-70'
                }`}
                data-testid={`card-testimonial-${index}`}
              >
                <CardContent className="p-6 text-center space-y-4">
                  <Avatar className="w-20 h-20 mx-auto ring-2 ring-primary/20">
                    <AvatarImage src={testimonial.photoUrl} alt={testimonial.name} />
                    <AvatarFallback className="text-lg font-semibold">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>

                  <div>
                    <h4 className="font-semibold text-lg text-foreground">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>

                  <div className="flex items-center justify-center gap-1">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>

                  <p className="text-sm md:text-base text-foreground/80 italic leading-relaxed">
                    "{testimonial.comment}"
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={previousTestimonial}
              className="rounded-full"
              data-testid="button-previous-testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <div className="flex gap-2">
              {testimonials.slice(0, 3).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex ? 'bg-primary w-8' : 'bg-border'
                  }`}
                  data-testid={`button-testimonial-dot-${index}`}
                />
              ))}
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={nextTestimonial}
              className="rounded-full"
              data-testid="button-next-testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>

          <div className="mt-12 text-center">
            <p className="text-lg font-semibold text-foreground mb-2">
              Rated 4.70 based on 93 reviews
            </p>
            <div className="flex items-center justify-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className={`w-5 h-5 ${i < 4 ? 'fill-primary text-primary' : 'fill-muted text-muted'}`} />
              ))}
            </div>
          </div>

          <div className="mt-12 text-center">
            <Dialog open={showForm} onOpenChange={setShowForm}>
              <DialogTrigger asChild>
                <Button
                  size="lg"
                  className="rounded-full"
                  data-testid="button-write-review"
                >
                  <Plus className="w-5 h-5 mr-2" />
                  Write a Review
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                <ReviewForm />
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </section>
  );
}

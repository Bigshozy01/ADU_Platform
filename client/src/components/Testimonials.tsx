import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";
import testimonialPhoto from '@assets/generated_images/Homeowner_testimonial_photo_d354b568.png';

const testimonials = [
  {
    name: "Sarah & John Martinez",
    location: "Los Angeles, CA",
    rating: 5,
    text: "The entire process was incredibly smooth. We went from feasibility check to having our ADU built in just 8 months. The platform made everything transparent and easy.",
    photoUrl: testimonialPhoto,
  },
  {
    name: "David Chen",
    location: "Portland, OR",
    rating: 5,
    text: "I was skeptical about doing this online, but Nuance exceeded my expectations. The builder they matched me with was professional, and the quote was accurate to the penny.",
    photoUrl: "",
  },
];

export default function Testimonials() {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What Homeowners Say</h2>
          <p className="text-lg text-muted-foreground">
            Trusted by thousands of homeowners across the country
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index}>
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-chart-4 text-chart-4" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={testimonial.photoUrl} alt={testimonial.name} />
                    <AvatarFallback>{testimonial.name.split(' ')[0][0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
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

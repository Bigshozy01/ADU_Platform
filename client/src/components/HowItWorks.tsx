import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Home, FileText, CreditCard, Users, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: MapPin,
    title: "Check Feasibility",
    description: "Enter your address to get instant zoning and feasibility results in under 10 seconds.",
  },
  {
    icon: Home,
    title: "Choose Your Plan",
    description: "Browse our catalog of architect-designed ADU plans and select your favorite.",
  },
  {
    icon: FileText,
    title: "Get Instant Quote",
    description: "Receive a transparent, itemized quote with all costs included - no surprises.",
  },
  {
    icon: CreditCard,
    title: "Secure Financing",
    description: "Explore financing options and pay your deposit securely online.",
  },
  {
    icon: Users,
    title: "Connect with Builder",
    description: "Get matched with vetted local builders who specialize in ADU construction.",
  },
  {
    icon: CheckCircle,
    title: "Build Your ADU",
    description: "Track progress, manage payments, and communicate with your builder all in one place.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From feasibility check to completed ADU in six simple steps
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Card key={index} className="relative hover-elevate transition-transform hover:-translate-y-1">
                <CardContent className="pt-6">
                  <div className="absolute -top-4 left-6 bg-primary text-primary-foreground rounded-full h-8 w-8 flex items-center justify-center font-bold text-sm">
                    {index + 1}
                  </div>
                  <Icon className="h-10 w-10 text-primary mb-4" />
                  <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

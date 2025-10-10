import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Search, FileText, Home, DollarSign, CreditCard, Users } from "lucide-react";
import { Link } from "wouter";

export default function HowItWorks() {
  const steps = [
    {
      icon: Search,
      title: "Property Analysis",
      description: "Enter your property address to get an instant feasibility assessment. We'll analyze zoning, lot size, and local regulations.",
    },
    {
      icon: FileText,
      title: "Review Results",
      description: "Review your property's feasibility assessment and see if your property qualifies for an ADU.",
    },
    {
      icon: Home,
      title: "Select ADU Plan",
      description: "Browse our curated ADU designs and select the one that fits your needs. Get transparent pricing and customization options.",
    },
    {
      icon: DollarSign,
      title: "Get Quote",
      description: "Receive a detailed, itemized quote with transparent pricing for your selected ADU plan.",
    },
    {
      icon: CreditCard,
      title: "Pay Deposit",
      description: "Secure your project with a deposit payment. This reserves your spot in the construction queue.",
    },
    {
      icon: Users,
      title: "Connect with Builder",
      description: "We connect you with pre-vetted, licensed contractors in your area. Your chosen builder handles permits, construction, and inspections.",
    },
  ];

  const benefits = [
    "Instant feasibility checks using real property data",
    "Transparent, itemized quotes with no hidden fees",
    "Pre-vetted builders with verified licenses and insurance",
    "Project tracking dashboard to monitor progress",
    "Dedicated support throughout the entire process",
    "Competitive pricing with deposit protection",
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="bg-gradient-to-br from-primary via-primary to-primary/90 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">How It Works</h1>
            <p className="text-lg text-white/90 max-w-3xl mx-auto">
              Building an ADU has never been easier. Follow our simple 6-step process 
              to go from idea to reality in months, not years.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <Card key={index} className="hover-elevate">
                  <CardContent className="pt-6">
                    <div className="flex gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-sm font-semibold text-primary">Step {index + 1}</span>
                        </div>
                        <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                        <p className="text-muted-foreground">{step.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="bg-card border border-border rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-6">Why Choose Nuance ADU?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mt-16">
            <Link href="/">
              <Button size="lg" data-testid="button-get-started-footer">
                Get Started Today
              </Button>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

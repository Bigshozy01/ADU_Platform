import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight } from "lucide-react";
import { useState } from "react";

export default function CTASection() {
  const [email, setEmail] = useState("");

  const handleSubmit = () => {
    console.log('Email submitted:', email);
  };

  return (
    <section className="py-16 md:py-24 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Build Your ADU?
          </h2>
          <p className="text-lg text-primary-foreground/90 mb-8">
            Get started today and see if your property qualifies. No credit card required.
          </p>

          <div className="flex gap-3 flex-col sm:flex-row max-w-md mx-auto mb-8">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-white text-foreground border-0 h-12"
              data-testid="input-cta-email"
            />
            <Button 
              size="lg" 
              className="bg-accent hover:bg-accent/90 text-accent-foreground border-0 h-12"
              onClick={handleSubmit}
              data-testid="button-cta-submit"
            >
              Get Started
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm text-primary-foreground/80">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-accent"></div>
              <span>No obligation</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-accent"></div>
              <span>Instant results</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-accent"></div>
              <span>Free to start</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

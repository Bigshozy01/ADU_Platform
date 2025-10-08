import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useState } from "react";
import heroImage from '@assets/generated_images/Modern_ADU_hero_image_86ccb7fd.png';

export default function HeroSection() {
  const [address, setAddress] = useState("");

  const handleSearch = () => {
    console.log('Searching address:', address);
  };

  return (
    <div className="relative bg-gradient-to-br from-primary via-primary to-primary/90 text-white overflow-hidden">
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/80 to-primary/70" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 lg:py-40">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Build Your Dream ADU
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
            Get instant feasibility checks, transparent quotes, and connect with vetted builders. 
            Start your ADU project in minutes, not months.
          </p>

          <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
            <label className="block text-sm font-medium mb-3">
              Enter your property address to get started
            </label>
            <div className="flex gap-3 flex-col sm:flex-row">
              <Input
                type="text"
                placeholder="123 Main Street, Los Angeles, CA"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="flex-1 bg-white text-foreground border-0 h-12"
                data-testid="input-address"
              />
              <Button 
                size="lg" 
                className="bg-accent hover:bg-accent/90 text-accent-foreground border-0 h-12"
                onClick={handleSearch}
                data-testid="button-check-feasibility"
              >
                <Search className="h-5 w-5 mr-2" />
                Check Feasibility
              </Button>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-8 text-sm">
            <div>
              <div className="text-2xl font-bold">15,000+</div>
              <div className="text-white/80">ADUs Built</div>
            </div>
            <div>
              <div className="text-2xl font-bold">500+</div>
              <div className="text-white/80">Vetted Builders</div>
            </div>
            <div>
              <div className="text-2xl font-bold">10 min</div>
              <div className="text-white/80">To Quote</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, CheckCircle, XCircle, AlertCircle } from "lucide-react";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import heroImage from '@assets/generated_images/Modern_ADU_hero_image_86ccb7fd.png';

type FeasibilityResult = {
  id: string;
  address: string;
  lotSize: number;
  zoningType: string;
  maxADUSize: number;
  bedrooms: string;
  setbackFront: number;
  setbackRear: number;
  setbackSide: number;
  status: "yes" | "no" | "maybe";
  attomData?: any;
};

export default function HeroSection() {
  const [address, setAddress] = useState("");
  const [result, setResult] = useState<FeasibilityResult | null>(null);
  const { toast } = useToast();

  const checkFeasibility = useMutation({
    mutationFn: async (address: string) => {
      const response = await apiRequest('POST', '/api/feasibility-check', { address });
      return await response.json() as FeasibilityResult;
    },
    onSuccess: (data) => {
      setResult(data);
      toast({
        title: "Feasibility Check Complete",
        description: `Your property ${data.status === "yes" ? "is eligible" : data.status === "no" ? "may not be eligible" : "might be eligible"} for an ADU.`,
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to check feasibility. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSearch = () => {
    if (!address.trim()) {
      toast({
        title: "Address Required",
        description: "Please enter your property address.",
        variant: "destructive",
      });
      return;
    }
    setResult(null);
    checkFeasibility.mutate(address);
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
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                className="flex-1 bg-white text-foreground border-0 h-12"
                data-testid="input-address"
                disabled={checkFeasibility.isPending}
              />
              <Button 
                size="lg" 
                className="bg-accent hover:bg-accent/90 text-accent-foreground border-0 h-12"
                onClick={handleSearch}
                disabled={checkFeasibility.isPending}
                data-testid="button-check-feasibility"
              >
                <Search className="h-5 w-5 mr-2" />
                {checkFeasibility.isPending ? "Checking..." : "Check Feasibility"}
              </Button>
            </div>

            {result && (
              <div className="mt-4 bg-white/20 backdrop-blur-md rounded-lg p-4 border border-white/30" data-testid="feasibility-results">
                <div className="flex items-start gap-3 mb-4">
                  {result.status === "yes" && <CheckCircle className="h-6 w-6 text-green-400 flex-shrink-0 mt-0.5" />}
                  {result.status === "no" && <XCircle className="h-6 w-6 text-red-400 flex-shrink-0 mt-0.5" />}
                  {result.status === "maybe" && <AlertCircle className="h-6 w-6 text-yellow-400 flex-shrink-0 mt-0.5" />}
                  <div>
                    <h3 className="font-semibold text-lg" data-testid="text-feasibility-status">
                      {result.status === "yes" && "Great News! Your Property Qualifies"}
                      {result.status === "no" && "Property May Not Qualify"}
                      {result.status === "maybe" && "Further Review Required"}
                    </h3>
                    <p className="text-sm text-white/80 mt-1">
                      {result.status === "yes" && "Based on property data, your lot appears suitable for an ADU."}
                      {result.status === "no" && "Your property may have constraints that limit ADU development."}
                      {result.status === "maybe" && "Your property may qualify, but requires additional verification."}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="bg-white/10 rounded-md p-3">
                    <div className="text-white/70">Lot Size</div>
                    <div className="font-semibold text-base" data-testid="text-lot-size">
                      {result.lotSize.toLocaleString()} sq ft
                    </div>
                  </div>
                  <div className="bg-white/10 rounded-md p-3">
                    <div className="text-white/70">Zoning</div>
                    <div className="font-semibold text-base" data-testid="text-zoning-type">
                      {result.zoningType}
                    </div>
                  </div>
                  <div className="bg-white/10 rounded-md p-3">
                    <div className="text-white/70">Max ADU Size</div>
                    <div className="font-semibold text-base" data-testid="text-max-adu-size">
                      {result.maxADUSize.toLocaleString()} sq ft
                    </div>
                  </div>
                  <div className="bg-white/10 rounded-md p-3">
                    <div className="text-white/70">Bedrooms</div>
                    <div className="font-semibold text-base" data-testid="text-bedrooms">
                      {result.bedrooms}
                    </div>
                  </div>
                </div>
              </div>
            )}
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

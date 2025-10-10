import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, CheckCircle, XCircle, AlertCircle } from "lucide-react";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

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
  dataSource?: 'attom' | 'fallback';
};

interface FeasibilityCheckerProps {
  onComplete?: (result: FeasibilityResult) => void;
  className?: string;
  variant?: "hero" | "standard";
}

export default function FeasibilityChecker({ 
  onComplete, 
  className = "",
  variant = "standard" 
}: FeasibilityCheckerProps) {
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
      if (onComplete) {
        onComplete(data);
      }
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

  const isHero = variant === "hero";
  const containerClass = isHero 
    ? "bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20" 
    : "bg-card border border-border rounded-lg p-6";
  
  const inputClass = isHero 
    ? "flex-1 bg-white text-foreground border-0 h-12" 
    : "flex-1 h-12";
  
  const buttonClass = isHero 
    ? "bg-accent hover:bg-accent/90 text-accent-foreground border-0 h-12" 
    : "h-12";

  const resultContainerClass = isHero
    ? "mt-4 bg-white/20 backdrop-blur-md rounded-lg p-4 border border-white/30"
    : "mt-4 bg-muted/50 rounded-lg p-4 border border-border";

  const labelClass = isHero ? "text-white" : "text-foreground";
  const textClass = isHero ? "text-white" : "text-foreground";

  return (
    <div className={`${containerClass} ${className}`}>
      <label className={`block text-sm font-medium mb-3 ${labelClass}`}>
        Enter your property address to get started
      </label>
      <div className="flex gap-3 flex-col sm:flex-row">
        <Input
          type="text"
          placeholder="123 Main Street, Los Angeles, CA"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          className={inputClass}
          data-testid="input-address"
          disabled={checkFeasibility.isPending}
        />
        <Button 
          size="lg" 
          className={buttonClass}
          onClick={handleSearch}
          disabled={checkFeasibility.isPending}
          data-testid="button-check-feasibility"
        >
          <Search className="h-5 w-5 mr-2" />
          {checkFeasibility.isPending ? "Checking..." : "Check Feasibility"}
        </Button>
      </div>

      {result && (
        <div className={resultContainerClass} data-testid="feasibility-results">
          {result.dataSource === 'fallback' && (
            <div className={`mb-4 p-3 rounded-md ${isHero ? "bg-yellow-500/20 border border-yellow-500/30" : "bg-yellow-50 border border-yellow-200 dark:bg-yellow-900/20 dark:border-yellow-800/30"}`}>
              <div className="flex items-start gap-2">
                <AlertCircle className={`h-4 w-4 flex-shrink-0 mt-0.5 ${isHero ? "text-yellow-300" : "text-yellow-600 dark:text-yellow-400"}`} />
                <p className={`text-sm ${isHero ? "text-yellow-100" : "text-yellow-800 dark:text-yellow-200"}`}>
                  Property data not found in our database. Showing estimated values based on typical properties in your area.
                </p>
              </div>
            </div>
          )}
          <div className="flex items-start gap-3 mb-4">
            {result.status === "yes" && <CheckCircle className="h-6 w-6 text-green-400 flex-shrink-0 mt-0.5" />}
            {result.status === "no" && <XCircle className="h-6 w-6 text-red-400 flex-shrink-0 mt-0.5" />}
            {result.status === "maybe" && <AlertCircle className="h-6 w-6 text-yellow-400 flex-shrink-0 mt-0.5" />}
            <div>
              <h3 className={`font-semibold text-lg ${textClass}`} data-testid="text-feasibility-status">
                {result.status === "yes" && "Great News! Your Property Qualifies"}
                {result.status === "no" && "Property May Not Qualify"}
                {result.status === "maybe" && "Further Review Required"}
              </h3>
              <p className={`text-sm mt-1 ${isHero ? "text-white/80" : "text-muted-foreground"}`}>
                {result.dataSource === 'attom' && result.status === "yes" && "Based on real property data, your lot appears suitable for an ADU."}
                {result.dataSource === 'attom' && result.status === "no" && "Based on real property data, your property may have constraints that limit ADU development."}
                {result.dataSource === 'attom' && result.status === "maybe" && "Based on real property data, your property may qualify, but requires additional verification."}
                {result.dataSource === 'fallback' && result.status === "yes" && "Based on estimated data, your lot may be suitable for an ADU."}
                {result.dataSource === 'fallback' && result.status === "no" && "Based on estimated data, your property may have constraints that limit ADU development."}
                {result.dataSource === 'fallback' && result.status === "maybe" && "Based on estimated data, your property may qualify, but requires additional verification."}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className={isHero ? "bg-white/10 rounded-md p-3" : "bg-background rounded-md p-3 border border-border"}>
              <div className={isHero ? "text-white/70" : "text-muted-foreground"}>Lot Size</div>
              <div className={`font-semibold text-base ${textClass}`} data-testid="text-lot-size">
                {result.lotSize.toLocaleString()} sq ft
              </div>
            </div>
            <div className={isHero ? "bg-white/10 rounded-md p-3" : "bg-background rounded-md p-3 border border-border"}>
              <div className={isHero ? "text-white/70" : "text-muted-foreground"}>Zoning</div>
              <div className={`font-semibold text-base ${textClass}`} data-testid="text-zoning-type">
                {result.zoningType}
              </div>
            </div>
            <div className={isHero ? "bg-white/10 rounded-md p-3" : "bg-background rounded-md p-3 border border-border"}>
              <div className={isHero ? "text-white/70" : "text-muted-foreground"}>Max ADU Size</div>
              <div className={`font-semibold text-base ${textClass}`} data-testid="text-max-adu-size">
                {result.maxADUSize.toLocaleString()} sq ft
              </div>
            </div>
            <div className={isHero ? "bg-white/10 rounded-md p-3" : "bg-background rounded-md p-3 border border-border"}>
              <div className={isHero ? "text-white/70" : "text-muted-foreground"}>Bedrooms</div>
              <div className={`font-semibold text-base ${textClass}`} data-testid="text-bedrooms">
                {result.bedrooms}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import { useQuery } from "@tanstack/react-query";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ADUPlanCard from "@/components/ADUPlanCard";
import { Skeleton } from "@/components/ui/skeleton";

type ADUPlan = {
  id: string;
  name: string;
  type: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  basePriceMin: number;
  basePriceMax: number;
  description: string;
  features: string[];
  imageUrl: string;
  floorPlanUrl?: string;
};

export default function Plans() {
  const { data: plans, isLoading } = useQuery<ADUPlan[]>({
    queryKey: ["/api/plans"],
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="bg-gradient-to-br from-primary via-primary to-primary/90 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Browse ADU Plans</h1>
            <p className="text-lg text-white/90 max-w-3xl">
              Explore our curated collection of ADU designs. From cozy studios to spacious 
              two-bedroom units, find the perfect plan for your property.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="space-y-4">
                  <Skeleton className="h-64 w-full" />
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {plans?.map((plan) => (
                <ADUPlanCard
                  key={plan.id}
                  id={plan.id}
                  title={plan.name}
                  type={plan.type}
                  bedrooms={plan.bedrooms}
                  sqft={plan.sqft}
                  priceRange={`$${plan.basePriceMin.toLocaleString()} - $${plan.basePriceMax.toLocaleString()}`}
                  imageUrl={plan.imageUrl}
                  style={plan.type}
                />
              ))}
            </div>
          )}

          {!isLoading && (!plans || plans.length === 0) && (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg">No plans available at the moment.</p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

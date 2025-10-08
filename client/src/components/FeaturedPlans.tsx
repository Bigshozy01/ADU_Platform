import ADUPlanCard from "./ADUPlanCard";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import studioImage from '@assets/generated_images/Studio_ADU_plan_render_795250f1.png';
import oneBedImage from '@assets/generated_images/One_bedroom_ADU_render_f7d3df44.png';
import twoBedImage from '@assets/generated_images/Two_bedroom_ADU_render_2a9bb27d.png';

const plans = [
  {
    id: "studio-1",
    title: "Modern Studio",
    type: "studio",
    bedrooms: 0,
    sqft: 450,
    priceRange: "$85k - $110k",
    imageUrl: studioImage,
    style: "Modern",
  },
  {
    id: "1bed-1",
    title: "Farmhouse One Bedroom",
    type: "1bed",
    bedrooms: 1,
    sqft: 650,
    priceRange: "$110k - $145k",
    imageUrl: oneBedImage,
    style: "Farmhouse",
  },
  {
    id: "2bed-1",
    title: "Contemporary Two Bedroom",
    type: "2bed",
    bedrooms: 2,
    sqft: 900,
    priceRange: "$145k - $185k",
    imageUrl: twoBedImage,
    style: "Contemporary",
  },
];

export default function FeaturedPlans() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-3">Featured ADU Plans</h2>
            <p className="text-lg text-muted-foreground">
              Architect-designed, ready-to-build ADU plans
            </p>
          </div>
          <Button variant="outline" className="hidden sm:flex" data-testid="button-view-all-plans">
            View All Plans
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {plans.map((plan) => (
            <ADUPlanCard key={plan.id} {...plan} />
          ))}
        </div>

        <div className="text-center sm:hidden">
          <Button variant="outline" className="w-full" data-testid="button-view-all-plans-mobile">
            View All Plans
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Home, Maximize, DollarSign } from "lucide-react";

interface ADUPlanCardProps {
  id: string;
  title: string;
  type: string;
  bedrooms: number;
  sqft: number;
  priceRange: string;
  imageUrl: string;
  style: string;
}

export default function ADUPlanCard({
  title,
  type,
  bedrooms,
  sqft,
  priceRange,
  imageUrl,
  style,
}: ADUPlanCardProps) {
  return (
    <Card className="overflow-hidden hover-elevate transition-transform hover:-translate-y-1">
      <div className="aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>
      <CardHeader className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-xl font-semibold leading-tight" data-testid={`text-plan-title`}>
            {title}
          </h3>
          <Badge variant="secondary" className="shrink-0">{style}</Badge>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Home className="h-4 w-4" />
            <span>{bedrooms === 0 ? 'Studio' : `${bedrooms} BR`}</span>
          </div>
          <div className="flex items-center gap-1">
            <Maximize className="h-4 w-4" />
            <span>{sqft.toLocaleString()} sqft</span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline gap-2">
          <DollarSign className="h-5 w-5 text-muted-foreground" />
          <span className="text-2xl font-bold tabular-nums" data-testid={`text-price-range`}>
            {priceRange}
          </span>
        </div>
        <p className="text-sm text-muted-foreground mt-1">Estimated cost</p>
      </CardContent>
      <CardFooter>
        <Button className="w-full" data-testid={`button-view-details`}>
          View Details
        </Button>
      </CardFooter>
    </Card>
  );
}

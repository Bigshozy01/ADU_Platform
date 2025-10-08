import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle, AlertCircle, Download, ChevronDown } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { useState } from "react";

type FeasibilityStatus = "yes" | "no" | "maybe";

interface FeasibilityResultProps {
  status: FeasibilityStatus;
  address: string;
  lotSize: number;
  zoningType: string;
  maxADUSize: number;
  bedrooms: string;
  setbacks: {
    front: number;
    rear: number;
    side: number;
  };
}

export default function FeasibilityResult({
  status,
  address,
  lotSize,
  zoningType,
  maxADUSize,
  bedrooms,
  setbacks,
}: FeasibilityResultProps) {
  const [detailsOpen, setDetailsOpen] = useState(false);

  const statusConfig = {
    yes: {
      icon: CheckCircle2,
      color: "text-chart-3",
      bgColor: "bg-chart-3/10",
      title: "Your Property is Suitable for an ADU!",
      badge: "Approved",
      badgeVariant: "default" as const,
    },
    maybe: {
      icon: AlertCircle,
      color: "text-chart-4",
      bgColor: "bg-chart-4/10",
      title: "Your Property May Be Suitable",
      badge: "Further Review Needed",
      badgeVariant: "secondary" as const,
    },
    no: {
      icon: XCircle,
      color: "text-chart-5",
      bgColor: "bg-chart-5/10",
      title: "ADU Not Recommended",
      badge: "Not Feasible",
      badgeVariant: "destructive" as const,
    },
  };

  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <Card>
      <CardHeader className="space-y-4">
        <div className={`${config.bgColor} rounded-lg p-6 text-center`}>
          <Icon className={`h-16 w-16 mx-auto mb-4 ${config.color}`} />
          <CardTitle className="text-2xl mb-2">{config.title}</CardTitle>
          <Badge variant={config.badgeVariant} className="text-sm">
            {config.badge}
          </Badge>
        </div>
        <div>
          <p className="text-sm text-muted-foreground mb-1">Property Address</p>
          <p className="font-medium" data-testid="text-address">{address}</p>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Lot Size</p>
            <p className="font-semibold">{lotSize.toLocaleString()} sqft</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Zoning Type</p>
            <p className="font-semibold">{zoningType}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Max ADU Size</p>
            <p className="font-semibold">{maxADUSize.toLocaleString()} sqft</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Bedrooms Allowed</p>
            <p className="font-semibold">{bedrooms}</p>
          </div>
        </div>

        <Collapsible open={detailsOpen} onOpenChange={setDetailsOpen}>
          <CollapsibleTrigger className="flex items-center justify-between w-full p-3 hover-elevate rounded-md" data-testid="button-toggle-details">
            <span className="font-medium text-sm">Detailed Zoning Requirements</span>
            <ChevronDown className={`h-4 w-4 transition-transform ${detailsOpen ? 'rotate-180' : ''}`} />
          </CollapsibleTrigger>
          <CollapsibleContent className="pt-4">
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Front Setback</span>
                <span className="font-medium">{setbacks.front} ft</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Rear Setback</span>
                <span className="font-medium">{setbacks.rear} ft</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Side Setback</span>
                <span className="font-medium">{setbacks.side} ft</span>
              </div>
            </div>
          </CollapsibleContent>
        </Collapsible>

        <div className="flex gap-3 pt-2">
          <Button variant="outline" className="flex-1" data-testid="button-download-report">
            <Download className="h-4 w-4 mr-2" />
            Download Report
          </Button>
          {status !== "no" && (
            <Button className="flex-1" data-testid="button-browse-plans">
              Browse Plans
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, MapPin, CheckCircle2, Briefcase } from "lucide-react";

interface BuilderCardProps {
  id: string;
  name: string;
  photoUrl: string;
  licenseNumber: string;
  location: string;
  rating: number;
  reviewCount: number;
  projectCount: number;
  avgCost: string;
  verified: boolean;
}

export default function BuilderCard({
  name,
  photoUrl,
  licenseNumber,
  location,
  rating,
  reviewCount,
  projectCount,
  avgCost,
  verified,
}: BuilderCardProps) {
  return (
    <Card className="hover-elevate transition-transform hover:-translate-y-1">
      <CardHeader className="space-y-4">
        <div className="flex items-start gap-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={photoUrl} alt={name} />
            <AvatarFallback>{name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-lg truncate" data-testid="text-builder-name">
                {name}
              </h3>
              {verified && (
                <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
              )}
            </div>
            <p className="text-sm text-muted-foreground">License: {licenseNumber}</p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-chart-4 text-chart-4" />
            <span className="font-medium">{rating.toFixed(1)}</span>
            <span className="text-muted-foreground">({reviewCount})</span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>{location}</span>
          </div>
        </div>

        {verified && (
          <Badge variant="secondary" className="w-fit">
            Vetted by Nuance
          </Badge>
        )}
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <div className="flex items-center gap-1 text-muted-foreground mb-1">
              <Briefcase className="h-4 w-4" />
              <span>Projects Completed</span>
            </div>
            <p className="font-semibold">{projectCount}</p>
          </div>
          <div>
            <p className="text-muted-foreground mb-1">Avg. Project Cost</p>
            <p className="font-semibold">{avgCost}</p>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex gap-3">
        <Button variant="outline" className="flex-1" data-testid="button-view-profile">
          View Profile
        </Button>
        <Button className="flex-1" data-testid="button-contact-builder">
          Contact
        </Button>
      </CardFooter>
    </Card>
  );
}

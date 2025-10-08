import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Percent, TrendingDown, Calendar } from "lucide-react";

interface LoanOffer {
  lenderName: string;
  apr: number;
  monthlyPayment: number;
  term: number;
  loanAmount: number;
  featured?: boolean;
}

interface FinancingOptionsProps {
  offers: LoanOffer[];
}

export default function FinancingOptions({ offers }: FinancingOptionsProps) {
  return (
    <div className="space-y-4">
      <div className="text-center space-y-2 mb-6">
        <h2 className="text-2xl font-bold">Financing Options Available</h2>
        <p className="text-muted-foreground">
          Pre-qualified offers based on your project cost (soft credit check)
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {offers.map((offer, index) => (
          <Card key={index} className={offer.featured ? 'border-primary' : ''}>
            <CardHeader>
              <div className="flex items-start justify-between gap-2 mb-2">
                <CardTitle className="text-lg">{offer.lenderName}</CardTitle>
                {offer.featured && (
                  <Badge variant="default">Best Rate</Badge>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center gap-1 text-muted-foreground text-sm mb-1">
                    <Percent className="h-4 w-4" />
                    <span>APR</span>
                  </div>
                  <p className="text-2xl font-bold tabular-nums">{offer.apr}%</p>
                </div>
                <div>
                  <div className="flex items-center gap-1 text-muted-foreground text-sm mb-1">
                    <Calendar className="h-4 w-4" />
                    <span>Term</span>
                  </div>
                  <p className="text-2xl font-bold tabular-nums">{offer.term} yrs</p>
                </div>
              </div>

              <div className="bg-muted/50 rounded-lg p-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                  <TrendingDown className="h-4 w-4" />
                  <span>Estimated Monthly Payment</span>
                </div>
                <p className="text-3xl font-bold tabular-nums" data-testid={`text-monthly-payment-${index}`}>
                  ${offer.monthlyPayment.toLocaleString()}
                </p>
              </div>

              <div className="text-sm text-muted-foreground">
                Loan amount: ${offer.loanAmount.toLocaleString()}
              </div>

              <Button className="w-full" variant={offer.featured ? "default" : "outline"} data-testid={`button-apply-loan-${index}`}>
                Apply Now
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <p className="text-xs text-center text-muted-foreground mt-4">
        Rates and terms are estimates. Final approval subject to credit review and additional documentation.
      </p>
    </div>
  );
}

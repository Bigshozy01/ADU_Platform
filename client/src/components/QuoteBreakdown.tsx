import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Download, CreditCard } from "lucide-react";

interface QuoteItem {
  label: string;
  amount: number;
  description?: string;
}

interface QuoteBreakdownProps {
  planName: string;
  items: QuoteItem[];
  depositAmount: number;
}

export default function QuoteBreakdown({
  planName,
  items,
  depositAmount,
}: QuoteBreakdownProps) {
  const subtotal = items.reduce((sum, item) => sum + item.amount, 0);
  const tax = subtotal * 0.0925;
  const total = subtotal + tax;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quote Breakdown</CardTitle>
        <p className="text-sm text-muted-foreground">For {planName}</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          {items.map((item, index) => (
            <div key={index} className="flex justify-between items-start gap-4">
              <div className="flex-1">
                <p className="font-medium">{item.label}</p>
                {item.description && (
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                )}
              </div>
              <p className="font-semibold tabular-nums shrink-0">
                ${item.amount.toLocaleString()}
              </p>
            </div>
          ))}
        </div>

        <Separator />

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="font-medium tabular-nums">${subtotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Tax (9.25%)</span>
            <span className="font-medium tabular-nums">${tax.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
          </div>
        </div>

        <Separator />

        <div className="flex justify-between items-baseline">
          <span className="text-lg font-semibold">Total</span>
          <span className="text-3xl font-bold tabular-nums" data-testid="text-total-amount">
            ${total.toLocaleString(undefined, { maximumFractionDigits: 0 })}
          </span>
        </div>

        <div className="bg-muted/50 rounded-lg p-4">
          <div className="flex justify-between items-center">
            <div>
              <p className="font-medium">Deposit Required</p>
              <p className="text-sm text-muted-foreground">To start your project</p>
            </div>
            <p className="text-2xl font-bold text-primary tabular-nums">
              ${depositAmount.toLocaleString()}
            </p>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex gap-3">
        <Button variant="outline" className="flex-1" data-testid="button-download-quote">
          <Download className="h-4 w-4 mr-2" />
          Download PDF
        </Button>
        <Button className="flex-1" data-testid="button-pay-deposit">
          <CreditCard className="h-4 w-4 mr-2" />
          Pay Deposit
        </Button>
      </CardFooter>
    </Card>
  );
}

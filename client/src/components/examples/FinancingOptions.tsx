import FinancingOptions from '../FinancingOptions';

export default function FinancingOptionsExample() {
  return (
    <div className="p-8 bg-background max-w-4xl">
      <FinancingOptions
        offers={[
          {
            lenderName: "GreenSky Financial",
            apr: 6.99,
            monthlyPayment: 1247,
            term: 15,
            loanAmount: 112000,
            featured: true,
          },
          {
            lenderName: "LightStream",
            apr: 7.49,
            monthlyPayment: 1289,
            term: 15,
            loanAmount: 112000,
          },
          {
            lenderName: "Marcus by Goldman Sachs",
            apr: 7.99,
            monthlyPayment: 1328,
            term: 15,
            loanAmount: 112000,
          },
        ]}
      />
    </div>
  );
}

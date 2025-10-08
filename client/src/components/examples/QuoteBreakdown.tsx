import QuoteBreakdown from '../QuoteBreakdown';

export default function QuoteBreakdownExample() {
  return (
    <div className="p-8 bg-background max-w-lg">
      <QuoteBreakdown
        planName="Modern Studio ADU"
        items={[
          { label: "ADU Plan Base Cost", amount: 85000, description: "Includes materials and construction" },
          { label: "Site Preparation", amount: 12000, description: "Grading, utilities connection" },
          { label: "Permit Fees", amount: 8500, description: "City permits and inspections" },
          { label: "Design Services", amount: 6500, description: "Architectural plans and engineering" },
        ]}
        depositAmount={5000}
      />
    </div>
  );
}

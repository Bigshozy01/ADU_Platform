import FeasibilityResult from '../FeasibilityResult';

export default function FeasibilityResultExample() {
  return (
    <div className="p-8 bg-background max-w-2xl">
      <FeasibilityResult
        status="yes"
        address="123 Main Street, Los Angeles, CA 90012"
        lotSize={6500}
        zoningType="R1-1"
        maxADUSize={1200}
        bedrooms="1-2"
        setbacks={{
          front: 20,
          rear: 5,
          side: 4,
        }}
      />
    </div>
  );
}

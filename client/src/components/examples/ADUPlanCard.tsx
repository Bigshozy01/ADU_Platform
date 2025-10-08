import ADUPlanCard from '../ADUPlanCard';
import studioImage from '@assets/generated_images/Studio_ADU_plan_render_795250f1.png';

export default function ADUPlanCardExample() {
  return (
    <div className="p-8 bg-background">
      <ADUPlanCard
        id="studio-modern"
        title="Modern Studio"
        type="studio"
        bedrooms={0}
        sqft={450}
        priceRange="$85k - $110k"
        imageUrl={studioImage}
        style="Modern"
      />
    </div>
  );
}

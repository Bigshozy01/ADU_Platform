import BuilderCard from '../BuilderCard';
import builderPhoto from '@assets/generated_images/Builder_profile_photo_b6dc6306.png';

export default function BuilderCardExample() {
  return (
    <div className="p-8 bg-background">
      <BuilderCard
        id="builder-1"
        name="Mike Johnson"
        photoUrl={builderPhoto}
        licenseNumber="CA-987654"
        location="Los Angeles, CA"
        rating={4.8}
        reviewCount={127}
        projectCount={89}
        avgCost="$95k - $125k"
        verified={true}
      />
    </div>
  );
}

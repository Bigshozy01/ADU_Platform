import FeasibilityChecker from "@/components/FeasibilityChecker";
import heroImage from '@assets/generated_images/Modern_ADU_hero_image_86ccb7fd.png';

export default function HeroSection() {

  return (
    <div className="relative bg-gradient-to-br from-primary via-primary to-primary/90 text-white overflow-hidden">
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/80 to-primary/70" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 lg:py-40">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Build Your Dream ADU
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
            Get instant feasibility checks, transparent quotes, and connect with vetted builders. 
            Start your ADU project in minutes, not months.
          </p>

          <FeasibilityChecker variant="hero" />

          <div className="mt-8 flex flex-wrap gap-8 text-sm">
            <div>
              <div className="text-2xl font-bold">15,000+</div>
              <div className="text-white/80">ADUs Built</div>
            </div>
            <div>
              <div className="text-2xl font-bold">500+</div>
              <div className="text-white/80">Vetted Builders</div>
            </div>
            <div>
              <div className="text-2xl font-bold">10 min</div>
              <div className="text-white/80">To Quote</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

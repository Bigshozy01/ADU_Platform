import { storage } from "./storage";

async function seed() {
  console.log("Seeding database with ADU plans...");

  const plans = [
    {
      title: "Modern Studio",
      type: "studio",
      bedrooms: 0,
      sqft: 450,
      basePriceMin: 85000,
      basePriceMax: 110000,
      imageUrl: "/api/placeholder/studio.jpg",
      style: "Modern",
      description: "A sleek, contemporary studio ADU perfect for single occupants or guests.",
      timeline: "6-8 months",
    },
    {
      title: "Farmhouse One Bedroom",
      type: "1bed",
      bedrooms: 1,
      sqft: 650,
      basePriceMin: 110000,
      basePriceMax: 145000,
      imageUrl: "/api/placeholder/1bed.jpg",
      style: "Farmhouse",
      description: "Charming one-bedroom ADU with rustic appeal and modern amenities.",
      timeline: "7-9 months",
    },
    {
      title: "Contemporary Two Bedroom",
      type: "2bed",
      bedrooms: 2,
      sqft: 900,
      basePriceMin: 145000,
      basePriceMax: 185000,
      imageUrl: "/api/placeholder/2bed.jpg",
      style: "Contemporary",
      description: "Spacious two-bedroom ADU ideal for extended family or rental income.",
      timeline: "8-10 months",
    },
    {
      title: "Minimalist Studio",
      type: "studio",
      bedrooms: 0,
      sqft: 400,
      basePriceMin: 78000,
      basePriceMax: 102000,
      imageUrl: "/api/placeholder/mini-studio.jpg",
      style: "Modern",
      description: "Compact and efficient studio with clean lines and smart storage.",
      timeline: "5-7 months",
    },
    {
      title: "Traditional One Bedroom",
      type: "1bed",
      bedrooms: 1,
      sqft: 700,
      basePriceMin: 118000,
      basePriceMax: 152000,
      imageUrl: "/api/placeholder/traditional-1bed.jpg",
      style: "Traditional",
      description: "Classic design with timeless appeal and comfortable living spaces.",
      timeline: "7-9 months",
    },
    {
      title: "Modern Two Bedroom",
      type: "2bed",
      bedrooms: 2,
      sqft: 950,
      basePriceMin: 152000,
      basePriceMax: 195000,
      imageUrl: "/api/placeholder/modern-2bed.jpg",
      style: "Modern",
      description: "Contemporary two-bedroom with open floor plan and luxury finishes.",
      timeline: "9-11 months",
    },
  ];

  for (const plan of plans) {
    try {
      await storage.createAduPlan(plan);
      console.log(`Created plan: ${plan.title}`);
    } catch (error) {
      console.error(`Error creating plan ${plan.title}:`, error);
    }
  }

  console.log("Seeding complete!");
}

seed().catch(console.error);

import { db } from "./db";
import { stylists, transformations, reviews } from "@shared/schema";

async function seed() {
  console.log("Seeding database...");

  // Seed stylists
  const existingStylists = await db.select().from(stylists);
  if (existingStylists.length === 0) {
    await db.insert(stylists).values([
      {
        name: "Mona",
        photoUrl: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/irRIPLCsfElfITNti12E/media/66e5d7c9c3cfd413fc1c891c.jpeg",
        bio: "Master stylist with expertise in hair coloring, Brazilian blowouts, and precision cuts. Known for creating looks that enhance your natural beauty.",
        specialties: "Hair Coloring, Brazilian Blowout, Precision Cuts, Highlights",
        yearsExperience: 15,
        isActive: true,
      },
      {
        name: "Sarah Johnson",
        photoUrl: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/irRIPLCsfElfITNti12E/media/66e5d7c9d4ebe74275e2524f.jpeg",
        bio: "Specialist in eyebrow threading and waxing services. Dedicated to providing precise, gentle treatments that deliver perfect results every time.",
        specialties: "Threading, Waxing, Facial Treatments, Brow Shaping",
        yearsExperience: 8,
        isActive: true,
      },
      {
        name: "Maria Garcia",
        photoUrl: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/irRIPLCsfElfITNti12E/media/66e5d7bf495871e292d3b03a.jpeg",
        bio: "Creative stylist specializing in modern cuts and color techniques. Expert in pixie cuts, balayage, and fashion-forward styles.",
        specialties: "Pixie Cuts, Balayage, Fashion Colors, Trendy Styles",
        yearsExperience: 10,
        isActive: true,
      },
    ]);
    console.log("✓ Seeded stylists");
  }

  // Seed transformations
  const existingTransformations = await db.select().from(transformations);
  if (existingTransformations.length === 0) {
    await db.insert(transformations).values([
      {
        title: "Blonde Highlights Transformation",
        description: "Beautiful blonde highlights adding dimension and brightness to dark hair.",
        beforePhotoUrl: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/irRIPLCsfElfITNti12E/media/66e5d7ad5a73a9a1e99c00db.jpeg",
        afterPhotoUrl: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/irRIPLCsfElfITNti12E/media/66e5d7c9a7ed7b959f0b3ea6.jpeg",
      },
      {
        title: "Balayage Color Magic",
        description: "Stunning balayage technique creating natural-looking dimension and depth.",
        beforePhotoUrl: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/irRIPLCsfElfITNti12E/media/66e5d7ad5a73a9a1e99c00db.jpeg",
        afterPhotoUrl: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/irRIPLCsfElfITNti12E/media/66e5d7c95a73a98c649c0a02.jpeg",
      },
      {
        title: "Bold Color Change",
        description: "Complete color transformation from dark to vibrant, fashion-forward tones.",
        beforePhotoUrl: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/irRIPLCsfElfITNti12E/media/66e5d7ad5a73a9a1e99c00db.jpeg",
        afterPhotoUrl: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/irRIPLCsfElfITNti12E/media/66e5d7ca5a73a9fa919c0a19.jpeg",
      },
    ]);
    console.log("✓ Seeded transformations");
  }

  // Seed some pre-approved reviews
  const existingReviews = await db.select().from(reviews);
  if (existingReviews.length === 0) {
    await db.insert(reviews).values([
      {
        name: "Shannon G.",
        rating: 5,
        comment: "My favorite place to get my eyebrows threaded. They come out perfect every single time. It's a little painful, but tolerable. She doesn't charge much, I think it's under $10.00. I was paying $15.00 some place else. She's very quick and friendly and always makes sure you're happy with the results. You can tell she's detailed in her work. Love this place to get my eyebrows done. It's the only place I go.",
        photoUrl: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/irRIPLCsfElfITNti12E/media/66e5d7c9c3cfd413fc1c891c.jpeg",
        isApproved: true,
      },
      {
        name: "Jenny N B.",
        rating: 5,
        comment: "AMZ Salon is situated in an unassuming strip mall between a Subway and a beauty supply store, but don't let this deter you. Mona is the best out there, and you get salon quality without salon prices. When she does my hair I feel like she pulls out every tool in her arsenal to make sure it's absolutely perfect.",
        photoUrl: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/irRIPLCsfElfITNti12E/media/66e5d7c9d4ebe74275e2524f.jpeg",
        isApproved: true,
      },
      {
        name: "Kelly M.",
        rating: 5,
        comment: "This place was amazing. The people were so kind and they did an amazing job with my pixie cut for a very affordable price!",
        photoUrl: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/irRIPLCsfElfITNti12E/media/66e5d7bf495871e292d3b03a.jpeg",
        isApproved: true,
      },
    ]);
    console.log("✓ Seeded reviews");
  }

  console.log("Database seeding complete!");
  process.exit(0);
}

seed().catch((error) => {
  console.error("Error seeding database:", error);
  process.exit(1);
});

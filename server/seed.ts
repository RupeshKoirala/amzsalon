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

  // Seed transformations - Using high-quality generated images
  const existingTransformations = await db.select().from(transformations);
  if (existingTransformations.length === 0) {
    await db.insert(transformations).values([
      {
        title: "Highlights & Waves Transformation",
        description: "Beautiful highlights with voluminous waves adding dimension and brightness to long hair.",
        beforePhotoUrl: "/attached_assets/generated_images/Before:_Unstyled_long_hair_aa737257.png",
        afterPhotoUrl: "/attached_assets/generated_images/After:_Styled_highlights_waves_c4dda709.png",
      },
      {
        title: "Platinum Blonde Balayage",
        description: "Stunning balayage technique transforming flat blonde into vibrant platinum with perfect waves.",
        beforePhotoUrl: "/attached_assets/generated_images/Before:_Flat_blonde_hair_b2be5f1b.png",
        afterPhotoUrl: "/attached_assets/generated_images/After:_Platinum_blonde_balayage_b48a664d.png",
      },
      {
        title: "Modern Pixie Cut",
        description: "Complete style transformation with a modern textured pixie cut for a confident new look.",
        beforePhotoUrl: "/attached_assets/generated_images/Before:_Short_outdated_cut_5801b654.png",
        afterPhotoUrl: "/attached_assets/generated_images/After:_Modern_textured_pixie_9f67df90.png",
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

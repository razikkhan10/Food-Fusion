/**
 * scripts/seed.ts
 * One-off helper: prints a demo tenant + staff payload you can post to the backend while
 * developing. Run with: npx tsx scripts/seed.ts
 * (Real seeding belongs to the backend; this only helps frontend devs.)
 */
const demo = {
  tenant: { slug: "spicegarden", name: "Spice Garden", primaryColor: "#0f6b66" },
  staff: [
    { fullName: "Demo Cashier", role: "cashier", shift: "morning" },
    { fullName: "Demo Chef", role: "chef", shift: "evening" },
  ],
};
console.log(JSON.stringify(demo, null, 2));

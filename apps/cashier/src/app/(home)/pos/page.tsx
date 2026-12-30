// Older POS links lead to the existing cashier Home screen.
import { redirect } from "next/navigation";

// Keep older POS bookmarks working by redirecting to Home.
export default function LegacyPosPage() {
  redirect("/home");
}

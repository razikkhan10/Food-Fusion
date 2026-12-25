// Older POS links lead to the existing cashier Home screen.
import { redirect } from "next/navigation";

export default function LegacyPosPage() {
  redirect("/home");
}

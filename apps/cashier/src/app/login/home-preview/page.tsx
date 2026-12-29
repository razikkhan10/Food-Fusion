// Redirects older preview links to Cashier Home in development.
import { notFound, redirect } from "next/navigation";

// Older dev bookmarks now forward to the single Cashier Home route.
export default function LegacyHomePreview() {
  if (process.env.NODE_ENV !== "development") notFound();
  redirect("/home");
}

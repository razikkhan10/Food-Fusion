import { notFound } from "next/navigation";
import { HomeScreen } from "@/modules/home/HomeScreen";

export default function HomePreviewPage() {
  if (process.env.NODE_ENV !== "development") {
    notFound();
  }

  return <HomeScreen />;
}

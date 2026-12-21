/** Home route: send the user straight to this app's main screen. */
import { redirect } from "next/navigation";

export default function Home() {
  redirect("/dashboard");
}

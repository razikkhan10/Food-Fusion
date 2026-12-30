// The Schedule route uses the same Cashier layout and register as Home.
import { Home } from "@/components/features/Home";

// Load the existing dashboard shell with the scheduling view selected.
export default function SchedulePage() {
  return <Home schedulePage />;
}

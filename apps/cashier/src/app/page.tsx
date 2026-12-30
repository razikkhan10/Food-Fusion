// The cashier entry starts with role selection and sign-in.
import { redirect } from "next/navigation";

// Send the Cashier root route to the login entry point.
export default function CashierEntry() {
  redirect("/login");
}

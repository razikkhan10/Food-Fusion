// The cashier entry starts with role selection and sign-in.
import { redirect } from "next/navigation";

export default function CashierEntry() {
  redirect("/login");
}

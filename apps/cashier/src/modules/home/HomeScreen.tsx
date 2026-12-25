import localFont from "next/font/local";
import { HomeClient } from "./HomeClient";

const brand = localFont({
  src: "./assets/brand.woff2",
  weight: "600",
  variable: "--ff-home-brand",
});
const poppins = localFont({
  src: [
    {
      path: "./assets/poppins-latin-400-normal.woff2",
      weight: "400",
    },
    {
      path: "./assets/poppins-latin-500-normal.woff2",
      weight: "500",
    },
    {
      path: "./assets/poppins-latin-600-normal.woff2",
      weight: "600",
    },
    { path: "./assets/poppins-latin-700-normal.woff2", weight: "700" },
  ],
});
type Props = { tablesPage?: boolean; menuPage?: boolean; selectedOrderId?: number };

export function HomeScreen(props: Props) {
  return (
    <div className={poppins.className + " " + brand.variable}>
      <HomeClient {...props} />
    </div>
  );
}

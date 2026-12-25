import type { StaticImageData } from "next/image";
import samosa from "./assets/samosa.png";
import dosa from "./assets/dosa.png";
import paneerTikka from "./assets/paneer-tikka.png";
import gulabJamun from "./assets/gulab-jamun.png";
import palakPaneer from "./assets/palak-paneer.png";
import choleBhature from "./assets/chole-bhature.png";
import mangoLassi from "./assets/mango-lassi.png";
import chickenBiryani from "./assets/chicken-biryani.png";
import friedMomos from "./assets/fried-momos.png";
import brownie from "./assets/brownie.png";
import pavBhaji from "./assets/pav-bhaji.png";
import idliSambar from "./assets/idli-sambar.png";
import icedCoffee from "./assets/iced-coffee.png";
import chowMein from "./assets/chow-mein.png";
import lemonSoda from "./assets/lemon-soda.png";
import chickenTikka from "./assets/chicken-tikka.png";
import starters from "./assets/starters.webp";
import breads from "./assets/breads.webp";
import paneer from "./assets/paneer.webp";
import chinese from "./assets/chinese.webp";
import thali from "./assets/thali.webp";
import desserts from "./assets/desserts.webp";
import cheeseBalls from "./assets/cheese-balls.webp";
import pizza from "./assets/veg-pizza.webp";
import sandwich from "./assets/sandwich.webp";
import potato from "./assets/honey-potato.webp";
import rice from "./assets/fried-rice.webp";
import fries from "./assets/fries.webp";
import soup from "./assets/soup.webp";
import margherita from "./assets/margherita.webp";
import burger from "./assets/burger.webp";

export const categories = [
  { name: "Starters", photo: starters },
  { name: "Breads", photo: breads },
  { name: "Paneer", photo: paneer },
  { name: "Chinese", photo: chinese },
  { name: "Thali", photo: thali },
  { name: "Desserts", photo: desserts },
  { name: "South Indian", photo: dosa },
  { name: "Drinks", photo: mangoLassi },
  { name: "Non Veg", photo: chickenTikka },
] as const;

type Category = (typeof categories)[number]["name"];
type DishArtwork = {
  photo: StaticImageData;
  category: Category;
  featured?: boolean;
  unavailable?: boolean;
  nonVeg?: boolean;
};

export const baseMenuArtwork: Record<string, DishArtwork> = {
  Samosa: { photo: samosa, category: "Starters" },
  Chowmein: { photo: chowMein, category: "Chinese" },
  "Cold Coffee": { photo: icedCoffee, category: "Drinks" },
  "Paneer Tikka": { photo: paneerTikka, category: "Paneer", featured: true },
  "Masala Dosa": { photo: dosa, category: "South Indian", featured: true },
  "Lemon Soda": { photo: lemonSoda, category: "Drinks" },
};

export const dineInDishes: readonly (DishArtwork & { name: string; price: number })[] = [
  { name: "Cheese Balls", photo: cheeseBalls, price: 180, category: "Starters", featured: true },
  { name: "Veg Pizza", photo: pizza, price: 180, category: "Starters", featured: true },
  {
    name: "Grilled Sandwiches",
    photo: sandwich,
    price: 180,
    category: "Starters",
    unavailable: true,
  },
  { name: "Honey Chilli Potato", photo: potato, price: 180, category: "Starters" },
  { name: "Chinese Fried Rice", photo: rice, price: 180, category: "Chinese", featured: true },
  { name: "French Fries", photo: fries, price: 180, category: "Starters" },
  { name: "Vegetable Soup", photo: soup, price: 180, category: "Starters" },
  { name: "Margherita Pizza", photo: margherita, price: 180, category: "Starters" },
  { name: "Cheese Burger", photo: burger, price: 180, category: "Starters" },
  { name: "Naan", photo: breads, price: 65, category: "Breads" },
  { name: "Paneer Lababdar", photo: paneer, price: 250, category: "Paneer", featured: true },
  { name: "Veg Thali", photo: thali, price: 320, category: "Thali" },
  { name: "Chocolate Dessert", photo: desserts, price: 160, category: "Desserts" },
  { name: "Gulab Jamun", photo: gulabJamun, price: 80, category: "Desserts" },
  { name: "Palak Paneer", photo: palakPaneer, price: 230, category: "Paneer" },
  { name: "Chole Bhature", photo: choleBhature, price: 180, category: "Thali", featured: true },
  { name: "Mango Lassi", photo: mangoLassi, price: 115, category: "Drinks" },
  {
    name: "Chicken Biryani",
    photo: chickenBiryani,
    price: 290,
    category: "Non Veg",
    featured: true,
    nonVeg: true,
  },
  { name: "Fried Momos", photo: friedMomos, price: 150, category: "Chinese" },
  { name: "Chocolate Brownie", photo: brownie, price: 140, category: "Desserts" },
  { name: "Pav Bhaji", photo: pavBhaji, price: 155, category: "Starters", featured: true },
  { name: "Idli Sambar", photo: idliSambar, price: 100, category: "South Indian" },
  { name: "Chicken Tikka", photo: chickenTikka, price: 270, category: "Non Veg", nonVeg: true },
];

export const recommendations = [
  { name: "Green Chutney", price: 0 },
  { name: "Dahi", price: 20 },
  { name: "Podina Chutney", price: 0 },
  { name: "Curry", price: 30 },
] as const;

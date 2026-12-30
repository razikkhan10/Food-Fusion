// Maps menu items and categories to the bundled food artwork.
import type { StaticImageData } from "next/image";
import samosa from "@/assets/images/menu/samosa.png";
import dosa from "@/assets/images/menu/dosa.png";
import paneerTikka from "@/assets/images/menu/paneer-tikka.png";
import gulabJamun from "@/assets/images/menu/gulab-jamun.png";
import palakPaneer from "@/assets/images/menu/palak-paneer.png";
import choleBhature from "@/assets/images/menu/chole-bhature.png";
import mangoLassi from "@/assets/images/menu/mango-lassi.png";
import chickenBiryani from "@/assets/images/menu/chicken-biryani.png";
import friedMomos from "@/assets/images/menu/fried-momos.png";
import brownie from "@/assets/images/menu/brownie.png";
import pavBhaji from "@/assets/images/menu/pav-bhaji.png";
import idliSambar from "@/assets/images/menu/idli-sambar.png";
import icedCoffee from "@/assets/images/menu/iced-coffee.png";
import chowMein from "@/assets/images/menu/chow-mein.png";
import lemonSoda from "@/assets/images/menu/lemon-soda.png";
import chickenTikka from "@/assets/images/menu/chicken-tikka.png";
import starters from "@/assets/images/menu/starters.webp";
import breads from "@/assets/images/menu/breads.webp";
import paneer from "@/assets/images/menu/paneer.webp";
import chinese from "@/assets/images/menu/chinese.webp";
import thali from "@/assets/images/menu/thali.webp";
import desserts from "@/assets/images/menu/desserts.webp";
import cheeseBalls from "@/assets/images/menu/cheese-balls.webp";
import pizza from "@/assets/images/menu/veg-pizza.webp";
import sandwich from "@/assets/images/menu/sandwich.webp";
import potato from "@/assets/images/menu/honey-potato.webp";
import rice from "@/assets/images/menu/fried-rice.webp";
import fries from "@/assets/images/menu/fries.webp";
import soup from "@/assets/images/menu/soup.webp";
import margherita from "@/assets/images/menu/margherita.webp";
import burger from "@/assets/images/menu/burger.webp";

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
  description?: string;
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

export const dineInDishes: readonly (DishArtwork & {
  name: string;
  price: number;
})[] = [
  {
    name: "Cheese Balls",
    description: "Crisp bites with a warm cheese centre, served with a dipping sauce.",
    photo: cheeseBalls,
    price: 180,
    category: "Starters",
    featured: true,
  },
  {
    name: "Veg Pizza",
    description: "Vegetarian pizza topped with vegetables, melted cheese and a tomato base.",
    photo: pizza,
    price: 180,
    category: "Starters",
    featured: true,
  },
  {
    name: "Grilled Sandwiches",
    description: "Golden grilled bread with a vegetable and cheese filling.",
    photo: sandwich,
    price: 180,
    category: "Starters",
    unavailable: true,
  },
  {
    name: "Honey Chilli Potato",
    photo: potato,
    price: 180,
    category: "Starters",
  },
  {
    name: "Chinese Fried Rice",
    photo: rice,
    price: 180,
    category: "Chinese",
    featured: true,
  },
  { name: "French Fries", photo: fries, price: 180, category: "Starters" },
  { name: "Vegetable Soup", photo: soup, price: 180, category: "Starters" },
  {
    name: "Margherita Pizza",
    photo: margherita,
    price: 180,
    category: "Starters",
  },
  { name: "Cheese Burger", photo: burger, price: 180, category: "Starters" },
  { name: "Naan", photo: breads, price: 65, category: "Breads" },
  {
    name: "Paneer Lababdar",
    photo: paneer,
    price: 250,
    category: "Paneer",
    featured: true,
  },
  { name: "Veg Thali", photo: thali, price: 320, category: "Thali" },
  {
    name: "Chocolate Dessert",
    photo: desserts,
    price: 160,
    category: "Desserts",
  },
  { name: "Gulab Jamun", photo: gulabJamun, price: 80, category: "Desserts" },
  { name: "Palak Paneer", photo: palakPaneer, price: 230, category: "Paneer" },
  {
    name: "Chole Bhature",
    photo: choleBhature,
    price: 180,
    category: "Thali",
    featured: true,
  },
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
  {
    name: "Chocolate Brownie",
    photo: brownie,
    price: 140,
    category: "Desserts",
  },
  {
    name: "Pav Bhaji",
    photo: pavBhaji,
    price: 155,
    category: "Starters",
    featured: true,
  },
  {
    name: "Idli Sambar",
    photo: idliSambar,
    price: 100,
    category: "South Indian",
  },
  {
    name: "Chicken Tikka",
    photo: chickenTikka,
    price: 270,
    category: "Non Veg",
    nonVeg: true,
  },
];

export const recommendations = [
  { name: "Green Chutney", price: 0 },
  { name: "Dahi", price: 20 },
  { name: "Podina Chutney", price: 0 },
  { name: "Curry", price: 30 },
] as const;

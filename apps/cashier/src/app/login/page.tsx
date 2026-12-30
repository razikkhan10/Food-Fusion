"use client";

// Cashier sign-in.

import { Button } from "@/components/ui/Controls";

import type { StaticImageData } from "next/image";
import { useState } from "react";
import LoginForm from "@/components/features/LoginForm";

// Common
import background from "@/assets/images/auth/login-background.svg";
import brandName from "@/assets/images/auth/food-fusion-wordmark.svg";
import logo from "@/assets/images/auth/food-fusion-logo.svg";

// Role card images
import captain from "@/assets/images/auth/captain-role.svg";
import cashier from "@/assets/images/auth/cashier-role.svg";
import chef from "@/assets/images/auth/chef-role.svg";
import staff from "@/assets/images/auth/staff-role.svg";

interface Role {
  id: "cashier" | "staff" | "captain" | "chef";
  label: string;
  image: StaticImageData;
}

const ROLES: Role[] = [
  { id: "cashier", label: "Cashier", image: cashier },
  { id: "staff", label: "Staff", image: staff },
  { id: "captain", label: "Captain", image: captain },
  { id: "chef", label: "Chef", image: chef },
];

// Show the role picker and open the chosen role's login form.
export default function LoginPage() {
  const [showCashierLogin, setShowCashierLogin] = useState(false);

  return (
    <main
      className="bg-cashier-surface flex min-h-dvh flex-col items-center justify-center bg-cover bg-center bg-no-repeat px-4 py-10"
      style={{ backgroundImage: `url("${background.src}")` }}
    >
      <header className="flex items-center justify-center gap-2 sm:gap-4 2xl:gap-10">
        <img src={logo.src} alt="" className="h-auto w-13 sm:w-20 xl:w-24 2xl:w-36" />
        <h1 className="leading-none">
          <img
            src={brandName.src}
            alt="Food Fusion"
            className="h-auto w-56 sm:w-88 xl:w-110 2xl:w-160"
          />
        </h1>
      </header>

      <nav
        aria-label="Select your role"
        className="mt-14 grid grid-cols-2 gap-8 sm:flex sm:gap-10 xl:mt-28 xl:gap-20 2xl:mt-48 2xl:gap-28"
      >
        {ROLES.map((role) => (
          <Button
            key={role.id}
            type="button"
            // Only cashier sign-in is enabled for now
            onClick={() => role.id === "cashier" && setShowCashierLogin(true)}
            className="cursor-pointer rounded-xl transition-transform duration-200 hover:scale-110 focus-visible:scale-110"
          >
            <img
              src={role.image.src}
              alt={role.label}
              className="block h-auto w-28 xl:w-32 2xl:w-44"
            />
          </Button>
        ))}
      </nav>

      {showCashierLogin && (
        <LoginForm
          roleId="cashier"
          roleLabel="Cashier"
          onClose={() => setShowCashierLogin(false)}
        />
      )}
    </main>
  );
}

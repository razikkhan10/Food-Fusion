"use client";

import type { StaticImageData } from "next/image";
import { useState } from "react";
import LoginForm from "@/modules/auth/LoginForm";

// Common
import background from "../../../public/assets/common/Background.svg";
import brandName from "../../../public/assets/common/FOOD FUSION.svg";
import logo from "../../../public/assets/common/logo.svg";

// Role card images
import captain from "../../../public/assets/roles/Captain.svg";
import cashier from "../../../public/assets/roles/Billing.svg";
import chef from "../../../public/assets/roles/Chef.svg";
import staff from "../../../public/assets/roles/Staff.svg";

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

export default function LoginPage() {
  const [showCashierLogin, setShowCashierLogin] = useState(false);

  return (
    <main
      className="flex min-h-dvh flex-col items-center justify-center bg-white bg-cover bg-center bg-no-repeat px-4 py-10"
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
          <button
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
          </button>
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

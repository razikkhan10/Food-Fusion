"use client";
/**
 * StaffForm.tsx - create-staff form (React Hook Form + Zod resolver).
 * Role ID is NOT typed here - the backend auto-generates it after save.
 */
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { staffFormSchema, type StaffFormInput } from "../schemas/staff-form.schema";

export function StaffForm({ onSubmit }: { onSubmit: (v: StaffFormInput) => void | Promise<void> }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<StaffFormInput>({ resolver: zodResolver(staffFormSchema) });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex max-w-md flex-col gap-3">
      <label className="flex flex-col gap-1 text-sm">
        Full name
        <input {...register("fullName")} className="h-10 rounded-md border px-3" />
        {errors.fullName && <span className="text-red-600">{errors.fullName.message}</span>}
      </label>
      <label className="flex flex-col gap-1 text-sm">
        Mobile
        <input {...register("mobile")} inputMode="numeric" className="h-10 rounded-md border px-3" />
        {errors.mobile && <span className="text-red-600">{errors.mobile.message}</span>}
      </label>
      <label className="flex flex-col gap-1 text-sm">
        Role
        <select {...register("role")} className="h-10 rounded-md border px-3">
          {["cashier", "waiter", "chef", "inventory", "delivery", "receptionist"].map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1 text-sm">
        Shift
        <select {...register("shift")} className="h-10 rounded-md border px-3">
          {["morning", "evening", "night"].map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </label>
      <button disabled={isSubmitting} className="h-10 rounded-md bg-brand text-white disabled:opacity-50">
        Save (Role ID auto-generates)
      </button>
    </form>
  );
}

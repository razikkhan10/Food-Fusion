/**
 * Login page - Kitchen (KDS) app.
 * Owner / Super Admin: Email + Password + OTP.  Staff: Role ID (e.g. FF-RYL-CSH01) + Password.
 * The form posts to the BACKEND, which sets the httpOnly session cookie. The token never touches JS.
 * TODO: build the real form with React Hook Form + Zod (see @ff/features/staff for an example).
 */
export default function LoginPage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center gap-4 p-6">
      <h1 className="text-2xl font-semibold">Kitchen (KDS) login</h1>
      <form method="post" action={`${process.env.NEXT_PUBLIC_API_URL}/auth/login`} className="flex flex-col gap-3">
        <label className="flex flex-col gap-1 text-sm">
          Role ID
          <input name="identifier" className="h-10 rounded-md border px-3" />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Password
          <input name="password" type="password" className="h-10 rounded-md border px-3" />
        </label>
        <button className="h-10 rounded-md bg-brand text-white">Login</button>
      </form>
    </main>
  );
}

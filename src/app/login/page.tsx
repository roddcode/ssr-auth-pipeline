import { loginAction } from "@/core/actions/auth.actions";

export default function LoginPage() {
  return (
    <div className="min-h-dvh flex items-center justify-center bg-[oklch(0.12_0_0)] p-4">
      <div className="w-full max-w-[560px] p-6 md:p-8 rounded-[20px] bg-[oklch(0.15_0_0)] border border-white/[0.04] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
        <h1 className="text-2xl font-semibold tracking-tight text-[oklch(0.95_0_0)] mb-6">
          Sign In
        </h1>

        <form action={loginAction} className="space-y-4">
          <div className="space-y-2">
            <label
              htmlFor="email"
              className="text-sm font-medium text-[oklch(0.65_0_0)] block"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              defaultValue="admin@clinic.com"
              className="w-full h-[44px] px-4 rounded-xl bg-black/20 border border-white/10 text-[oklch(0.95_0_0)] text-[16px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[oklch(0.70_0.15_250)]"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="password"
              className="text-sm font-medium text-[oklch(0.65_0_0)] block"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              defaultValue="password"
              className="w-full h-[44px] px-4 rounded-xl bg-black/20 border border-white/10 text-[oklch(0.95_0_0)] text-[16px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[oklch(0.70_0.15_250)]"
            />
          </div>

          <button
            type="submit"
            className="w-full min-h-[44px] mt-6 rounded-xl bg-[oklch(0.70_0.15_250)] text-white font-medium active:scale-95 transition-transform"
          >
            Continue
          </button>
        </form>
      </div>
    </div>
  );
}

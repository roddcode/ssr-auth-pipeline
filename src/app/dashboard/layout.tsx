import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const refreshToken = cookieStore.get("refresh_token")?.value;

  if (!refreshToken) {
    redirect("/login");
  }

  return (
    <div className="min-h-dvh bg-[oklch(0.12_0_0)] text-[oklch(0.95_0_0)] p-4 md:p-8">
      {children}
    </div>
  );
}

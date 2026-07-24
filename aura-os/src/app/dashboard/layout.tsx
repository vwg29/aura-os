import { auth } from "@/lib/auth-instance";
import { redirect } from "next/navigation";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  
  if (!session) {
    redirect("/auth/login");
  }

  return (
    <div className="min-h-screen bg-aura-bg">
      {/* Sidebar and navigation will be added in Phase 7 */}
      <main className="p-6">{children}</main>
    </div>
  );
}
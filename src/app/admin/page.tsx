import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";
import { authOptions } from "@/app/api/auth/[...nextauth]/auth-options";
import {jwtDecode} from "jwt-decode";
import FileDashboard from "@/app/shared/file/dashboard";
import { metaObject } from "@/config/site.config";
import { signOut } from "next-auth/react";

export const metadata = {
  ...metaObject(),
};

export default async function FileDashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== "admin") {
    redirect("/login");
  }

  // // Check backend token expiration
  if (session.user.accessToken) {
    try {
      const { exp } = jwtDecode<{ exp: number }>(session.user.accessToken);
      if (Date.now() >= exp * 1000) {
        // token expired → redirect to login
        signOut();
        redirect("/signin");
      }
    } catch {
      redirect("/signup");
    }
  }

  return <FileDashboard />;
}

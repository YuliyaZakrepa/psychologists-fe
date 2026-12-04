import { redirect } from "next/navigation";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Register",
  robots: { index: false, follow: true },
};
export default function RegisterPage() {
  redirect("/");
}

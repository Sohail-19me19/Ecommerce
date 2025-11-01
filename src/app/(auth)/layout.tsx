import type { Metadata } from "next";

import "../globals.css";

export const metadata: Metadata = {
  title: "Register",
  description: "create account for free and sign in",
};

export default function SignInLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f5f5f5] px-4 py-8">
      {children}
    </div>
  );
}
